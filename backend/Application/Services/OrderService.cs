using Application.Common.Exceptions;
using Microsoft.EntityFrameworkCore;

public class OrderService : IOrderService
{
    private readonly IUnitOfWork _uow;

    public OrderService(IUnitOfWork uow)
    {
        _uow = uow;
    }

    public async Task<int> CreateOrderAsync(int userId, CreateOrderRequest request)
    {
        // Retry logic for optimistic concurrency conflicts
        const int maxRetries = 3;
        int retryCount = 0;

        while (retryCount < maxRetries)
        {
            try
            {
                return await CreateOrderInternalAsync(userId, request);
            }
            catch (DbUpdateConcurrencyException) when (retryCount < maxRetries - 1)
            {
                retryCount++;
                await Task.Delay(100 * retryCount); // Exponential backoff
            }
        }

        throw new BadRequestException("Failed to create order due to concurrent updates. Please try again.");
    }

    private async Task<int> CreateOrderInternalAsync(int userId, CreateOrderRequest request)
    {
        // Begin transaction with Serializable isolation level for strong consistency
        // Serializable prevents: phantom reads, non-repeatable reads, dirty reads
        using var transaction = await _uow.Orders.BeginTransactionAsync();

        try
        {
            // Get user's cart and validate
            var cart = await _uow.Carts.GetCartByUserIdAsync(userId);
            
            if (cart == null)
                throw new BadRequestException("Cart is empty");

            // Get cart items
            var cartItems = await _uow.Carts.GetCartItemsQueryable(cart.Id)
                .Include(x => x.Product)
                .ToListAsync();

            if (!cartItems.Any())
                throw new BadRequestException("Cart is empty");

            // Lock and validate all products with pessimistic locking (FOR UPDATE)
            // This prevents concurrent transactions from modifying the same products
            // Sort by ProductId to prevent deadlocks
            decimal totalAmount = 0;
            var lockedProducts = new List<Product>();
            var sortedCartItems = cartItems.OrderBy(x => x.ProductId).ToList();
            
            foreach (var cartItem in sortedCartItems)
            {
                // Acquire row-level lock on product to prevent concurrent stock updates
                var product = await _uow.Products.GetByIdWithLockAsync(cartItem.ProductId);
                
                if (product == null)
                    throw new NotFoundException($"Product with ID {cartItem.ProductId} not found");

                if (!product.IsActive || product.IsDeleted)
                    throw new BadRequestException($"Product '{product.Name}' is not available");

                // Check stock after acquiring lock - ensures no race condition
                if (product.StockQuantity < cartItem.Quantity)
                    throw new BadRequestException($"Insufficient stock for '{product.Name}'. Available: {product.StockQuantity}");

                lockedProducts.Add(product);
                totalAmount += cartItem.TotalPrice;
            }

            // Calculate shipping fee
            // Free shipping for orders >= 500,000
            // 30,000 shipping fee for orders < 500,000
            decimal shippingFee = totalAmount >= 500000 ? 0 : 30000;
            decimal finalAmount = totalAmount + shippingFee;

            // Create order
            var order = new Order
            {
                UserId = userId,
                TotalAmount = finalAmount,
                ShippingFee = shippingFee,
                Status = OrderStatus.PENDING,
                ShippingAddress = request.ShippingAddress,
                Phone = request.Phone,
                Note = request.Note
            };

            _uow.Orders.CreateOrder(order);
            await _uow.SaveChangesAsync();

            // Create order items
            foreach (var cartItem in cartItems)
            {
                var orderItem = new OrderItem
                {
                    OrderId = order.Id,
                    ProductId = cartItem.ProductId,
                    Quantity = cartItem.Quantity,
                    Price = cartItem.Price,
                    TotalPrice = cartItem.TotalPrice
                };

                _uow.Orders.CreateOrderItem(orderItem);
            }

            await _uow.SaveChangesAsync();

            // Update product stock - products are already locked, safe to update
            foreach (var product in lockedProducts)
            {
                var cartItem = cartItems.First(x => x.ProductId == product.Id);
                product.StockQuantity -= cartItem.Quantity;
                _uow.Products.UpdateProduct(product);
            }

            await _uow.SaveChangesAsync();

            // Clear cart after successful order
            await ClearCartAsync(cart.Id);
            await _uow.SaveChangesAsync();

            await transaction.CommitAsync();

            return order.Id;
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    public async Task<GetOrderResponse> GetOrdersAsync(int userId, GetOrderRequest request)
    {
        var query = _uow.Orders.GetOrdersQueryable(userId);

        // Filter by status
        if (request.Status.HasValue)
        {
            query = query.Where(x => x.Status == request.Status.Value);
        }

        // Apply sorting
        query = ApplySorting(query, request.SortBy ?? OrderSortBy.CREATE_AT_DESC);

        // Get total count
        var total = await query.CountAsync();

        // Apply pagination
        int page = request.Page ?? 1;
        int limit = request.Limit ?? 10;
        query = query.Skip((page - 1) * limit).Take(limit);

        // Project to DTO
        var orders = await query.Select(x => new OrderResponse
        {
            Id = x.Id,
            UserId = x.UserId,
            TotalAmount = x.TotalAmount,
            ShippingFee = x.ShippingFee,
            Status = x.Status,
            ShippingAddress = x.ShippingAddress,
            Phone = x.Phone,
            Note = x.Note,
            TotalItems = x.OrderItems!.Count,
            CreateAt = x.CreateAt,
            UpdateAt = x.UpdateAt
        }).ToArrayAsync();

        return new GetOrderResponse
        {
            Page = page,
            Limit = limit,
            Total = total,
            Orders = orders
        };
    }

    public async Task<GetOrderDetailResponse> GetOrderDetailAsync(int userId, int orderId)
    {
        var order = await _uow.Orders.GetOrderByIdWithItemsAsync(orderId);

        if (order == null)
            throw new NotFoundException("Order not found");

        // Security check: Verify order belongs to user
        if (order.UserId != userId)
            throw new UnauthorizedAccessException("You don't have permission to view this order");

        var orderItems = order.OrderItems?.Select(x => new OrderItemDetailResponse
        {
            Id = x.Id,
            ProductId = x.ProductId,
            ProductName = x.Product!.Name,
            ProductSlug = x.Product.Slug,
            ProductImage = x.Product.Image,
            Quantity = x.Quantity,
            Price = x.Price,
            TotalPrice = x.TotalPrice
        }).ToArray() ?? Array.Empty<OrderItemDetailResponse>();

        var status = "";
        switch (order.Status)
        {
            case OrderStatus.PENDING:
                status = "PENDING";
                break;
            case OrderStatus.CONFIRMED:
                status = "CONFIRMED";
                break;
            case OrderStatus.SHIPPING:
                status = "SHIPPING";
                break;
            case OrderStatus.COMPLETED:
                status = "COMPLETED";
                break;
            case OrderStatus.CANCELLED:
                status = "CANCELLED";
                break;
            default:
                status = "UNKNOWN";
                break;
        }

        return new GetOrderDetailResponse
        {
            Id = order.Id,
            UserId = order.UserId,
            TotalAmount = order.TotalAmount,
            ShippingFee = order.ShippingFee,
            Status = status,
            ShippingAddress = order.ShippingAddress,
            Phone = order.Phone,
            Note = order.Note,
            CreateAt = order.CreateAt,
            ConfirmAt = order.ConfirmAt,
            ShipAt = order.ShipAt,
            CompleteAt = order.CompleteAt,
            CancelAt = order.CancelAt,
            UpdateAt = order.UpdateAt,
            OrderItems = orderItems
        };
    }

    private async Task ClearCartAsync(int cartId)
    {
        // Use ExecuteDeleteAsync to delete directly without tracking entities
        // This avoids tracking conflicts with Products loaded by GetByIdWithLockAsync
        await _uow.Carts.GetCartItemsQueryable(cartId)
            .ExecuteDeleteAsync();

        // Reset cart totals
        _uow.Carts.UpdateCartTotals(cartId, 0, 0);
    }

    // Admin operations
    public async Task<GetAdminOrdersResponse> GetOrdersForAdminAsync(GetAdminOrdersRequest request)
    {
        var query = _uow.Orders.GetAllOrdersQueryable();

        // Filter by status
        if (request.Status.HasValue)
        {
            query = query.Where(x => x.Status == request.Status.Value);
        }

        // Filter by search (username or email)
        // Use StartsWith for better index usage (LIKE 'keyword%' instead of LIKE '%keyword%')
        if (!string.IsNullOrWhiteSpace(request.Search))
        {
            var searchTerm = request.Search.Trim().ToLower();
            query = query.Where(x => 
                x.User!.Username.ToLower().StartsWith(searchTerm) ||
                x.User!.Email.ToLower().StartsWith(searchTerm));
        }

        // Filter by date range
        // Convert to UTC to satisfy PostgreSQL timestamp with time zone requirement
        if (request.FromDate.HasValue)
        {
            var fromDateUtc = DateTime.SpecifyKind(request.FromDate.Value, DateTimeKind.Utc);
            query = query.Where(x => x.CreateAt >= fromDateUtc);
        }

        if (request.ToDate.HasValue)
        {
            var toDateUtc = DateTime.SpecifyKind(request.ToDate.Value.AddDays(1), DateTimeKind.Utc);
            query = query.Where(x => x.CreateAt < toDateUtc);
        }

        // Apply sorting
        query = ApplySorting(query, request.SortBy ?? OrderSortBy.CREATE_AT_DESC);

        // Get total count
        var total = await query.CountAsync();

        // Apply pagination
        int page = request.Page ?? 1;
        int limit = request.Limit ?? 10;
        query = query.Skip((page - 1) * limit).Take(limit);

        // Project to DTO with User information
        var orders = await query
            .Include(x => x.User)
            .Include(x => x.OrderItems)
            .Select(x => new AdminOrderResponse
            {
                Id = x.Id,
                UserId = x.UserId,
                UserName = x.User!.FullName,
                UserEmail = x.User!.Email,
                TotalAmount = x.TotalAmount,
                ShippingFee = x.ShippingFee,
                Status = x.Status.ToString(),
                ShippingAddress = x.ShippingAddress,
                Phone = x.Phone,
                Note = x.Note,
                TotalItems = x.OrderItems!.Count,
                CreateAt = x.CreateAt,
                UpdateAt = x.UpdateAt
            }).ToArrayAsync();

        return new GetAdminOrdersResponse
        {
            Page = page,
            Limit = limit,
            Total = total,
            Orders = orders
        };
    }

    public async Task<GetOrderDetailResponse> GetOrderDetailForAdminAsync(int orderId)
    {
        var order = await _uow.Orders.GetOrderByIdWithItemsAsync(orderId);

        if (order == null)
            throw new NotFoundException("Order not found");

        var orderItems = order.OrderItems?.Select(x => new OrderItemDetailResponse
        {
            Id = x.Id,
            ProductId = x.ProductId,
            ProductName = x.Product!.Name,
            ProductSlug = x.Product.Slug,
            ProductImage = x.Product.Image,
            Quantity = x.Quantity,
            Price = x.Price,
            TotalPrice = x.TotalPrice
        }).ToArray() ?? Array.Empty<OrderItemDetailResponse>();

        return new GetOrderDetailResponse
        {
            Id = order.Id,
            UserId = order.UserId,
            TotalAmount = order.TotalAmount,
            ShippingFee = order.ShippingFee,
            Status = order.Status.ToString(),
            ShippingAddress = order.ShippingAddress,
            Phone = order.Phone,
            Note = order.Note,
            CreateAt = order.CreateAt,
            ConfirmAt = order.ConfirmAt,
            ShipAt = order.ShipAt,
            CompleteAt = order.CompleteAt,
            CancelAt = order.CancelAt,
            UpdateAt = order.UpdateAt,
            OrderItems = orderItems
        };
    }

    public async Task<int> UpdateOrderStatusByAdminAsync(int orderId, UpdateOrderStatusRequest request)
    {
        using var transaction = await _uow.Orders.BeginTransactionAsync();

        try
        {
            var order = await _uow.Orders.GetOrderByIdWithItemsAsync(orderId);

            if (order == null)
                throw new NotFoundException("Order not found");

            // Cannot update cancelled orders
            if (order.Status == OrderStatus.CANCELLED)
                throw new BadRequestException("Cannot update cancelled order");

            // Validate that status has not been set before (each status can only be set once)
            ValidateStatusNotAlreadySet(order, request.Status);

            // Validate status transition
            if (!IsValidStatusTransition(order.Status, request.Status))
                throw new BadRequestException($"Cannot change status from {order.Status} to {request.Status}");

            var oldStatus = order.Status;
            order.Status = request.Status;
            order.UpdateAt = DateTime.UtcNow;

            // Set timestamp for the new status
            SetStatusTimestamp(order, request.Status);

            if (!string.IsNullOrEmpty(request.Note))
            {
                order.Note = order.Note + $" [Admin: {request.Note}]";
            }

            _uow.Orders.UpdateOrder(order);

            // If admin cancels order, restore product stock
            if (request.Status == OrderStatus.CANCELLED)
            {
                await RestoreProductStockAsync(order);
            }

            await _uow.SaveChangesAsync();
            await transaction.CommitAsync();

            return order.Id;
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    public async Task<int> CancelOrderByUserAsync(int userId, int orderId)
    {
        using var transaction = await _uow.Orders.BeginTransactionAsync();

        try
        {
            var order = await _uow.Orders.GetOrderByIdWithItemsAsync(orderId);

            if (order == null)
                throw new NotFoundException("Order not found");

            // Security check: Verify order belongs to user
            if (order.UserId != userId)
                throw new UnauthorizedAccessException("You don't have permission to cancel this order");

            // Only allow cancellation of PENDING orders
            if (order.Status != OrderStatus.PENDING)
                throw new BadRequestException("Only pending orders can be cancelled. Please contact admin for other statuses.");

            // User can only cancel PENDING orders, so CancelAt should not be set yet
            if (order.CancelAt.HasValue)
                throw new BadRequestException("This order has already been cancelled");

            order.Status = OrderStatus.CANCELLED;
            order.CancelAt = DateTime.UtcNow;
            order.UpdateAt = DateTime.UtcNow;

            _uow.Orders.UpdateOrder(order);

            // Restore product stock
            await RestoreProductStockAsync(order);

            await _uow.SaveChangesAsync();
            await transaction.CommitAsync();

            return order.Id;
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // Helper methods
    private void ValidateStatusNotAlreadySet(Order order, OrderStatus newStatus)
    {
        // Validate that status timestamp has not been set (each status can only be confirmed once)
        switch (newStatus)
        {
            case OrderStatus.CONFIRMED:
                if (order.ConfirmAt.HasValue)
                    throw new BadRequestException("Order has already been confirmed");
                break;
            case OrderStatus.SHIPPING:
                if (order.ShipAt.HasValue)
                    throw new BadRequestException("Order has already been marked as shipping");
                break;
            case OrderStatus.COMPLETED:
                if (order.CompleteAt.HasValue)
                    throw new BadRequestException("Order has already been completed");
                break;
            case OrderStatus.CANCELLED:
                if (order.CancelAt.HasValue)
                    throw new BadRequestException("Order has already been cancelled");
                break;
        }
    }

    private void SetStatusTimestamp(Order order, OrderStatus status)
    {
        var now = DateTime.UtcNow;
        switch (status)
        {
            case OrderStatus.CONFIRMED:
                order.ConfirmAt = now;
                break;
            case OrderStatus.SHIPPING:
                order.ShipAt = now;
                break;
            case OrderStatus.COMPLETED:
                order.CompleteAt = now;
                break;
            case OrderStatus.CANCELLED:
                order.CancelAt = now;
                break;
        }
    }

    private bool IsValidStatusTransition(OrderStatus currentStatus, OrderStatus newStatus)
    {
        // Define valid status transitions
        return currentStatus switch
        {
            OrderStatus.PENDING => newStatus == OrderStatus.CONFIRMED || newStatus == OrderStatus.CANCELLED,
            OrderStatus.CONFIRMED => newStatus == OrderStatus.SHIPPING || newStatus == OrderStatus.CANCELLED,
            OrderStatus.SHIPPING => newStatus == OrderStatus.COMPLETED || newStatus == OrderStatus.CANCELLED,
            OrderStatus.COMPLETED => false, // Cannot change completed orders
            OrderStatus.CANCELLED => false, // Cannot change cancelled orders
            _ => false
        };
    }

    private async Task RestoreProductStockAsync(Order order)
    {
        if (order.OrderItems == null || !order.OrderItems.Any())
            return;

        // Sort by ProductId to prevent deadlocks
        var sortedOrderItems = order.OrderItems.OrderBy(x => x.ProductId).ToList();

        foreach (var item in sortedOrderItems)
        {
            var product = await _uow.Products.GetByIdAsync(item.ProductId);
            if (product != null)
            {
                product.StockQuantity += item.Quantity;
                _uow.Products.UpdateProduct(product);
            }
        }
    }

    private IQueryable<Order> ApplySorting(IQueryable<Order> query, OrderSortBy sortBy)
    {
        return sortBy switch
        {
            OrderSortBy.CREATE_AT_ASC => query.OrderBy(x => x.CreateAt),
            OrderSortBy.CREATE_AT_DESC => query.OrderByDescending(x => x.CreateAt),
            OrderSortBy.TOTAL_AMOUNT_ASC => query.OrderBy(x => x.TotalAmount),
            OrderSortBy.TOTAL_AMOUNT_DESC => query.OrderByDescending(x => x.TotalAmount),
            OrderSortBy.STATUS_ASC => query.OrderBy(x => x.Status),
            OrderSortBy.STATUS_DESC => query.OrderByDescending(x => x.Status),
            _ => query.OrderByDescending(x => x.CreateAt)
        };
    }
}
