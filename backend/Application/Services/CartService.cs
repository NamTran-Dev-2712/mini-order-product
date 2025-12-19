using Application.Common.Exceptions;
using Microsoft.EntityFrameworkCore;

public class CartService : ICartService
{
    private readonly IUnitOfWork _uow;

    public CartService(IUnitOfWork uow)
    {
        _uow = uow;
    }

    public async Task<int> AddToCartAsync(int userId, AddToCartRequest request)
    {
        // Begin transaction with ReadCommitted isolation level for optimal concurrency
        using var transaction = await _uow.Carts.BeginTransactionAsync();

        try
        {
            // Validate product exists, is active, and has sufficient stock
            var product = await _uow.Products.GetByIdAsync(request.ProductId);
            
            if (product == null)
                throw new NotFoundException("Product not found");

            if (!product.IsActive)
                throw new BadRequestException("Product is not active");

            if (product.IsDeleted)
                throw new BadRequestException("Product is not available");

            if (product.StockQuantity < request.Quantity)
                throw new BadRequestException($"Insufficient stock. Available: {product.StockQuantity}");

            // Get or create cart for user
            var cart = await _uow.Carts.GetCartByUserIdAsync(userId);
            
            if (cart == null)
            {
                // Verify user exists
                var userExists = await _uow.Users.GetUserByIdAsync(userId);
                if (userExists == null)
                    throw new NotFoundException("User not found");
                
                // Create new cart for user - only set FK, not navigation property
                var newCart = new Cart
                {
                    UserId = userId,
                    TotalPrice = 0,
                    TotalItems = 0
                };

                _uow.Carts.CreateCart(newCart);
                await _uow.SaveChangesAsync();
                cart = newCart;
            }

            // Check if product already exists in cart
            var existingCartItem = await _uow.Carts.GetCartItemByCartIdAndProductIdAsync(cart.Id, request.ProductId);

            if (existingCartItem != null)
            {
                // Update existing cart item
                var newQuantity = existingCartItem.Quantity + request.Quantity;

                if (newQuantity > product.StockQuantity)
                    throw new BadRequestException($"Total quantity exceeds available stock. Available: {product.StockQuantity}");

                existingCartItem.Quantity = newQuantity;
                existingCartItem.TotalPrice = existingCartItem.Price * newQuantity;
                existingCartItem.UpdateAt = DateTime.UtcNow;

                _uow.Carts.UpdateCartItem(existingCartItem);
            }
            else
            {
                // Create new cart item - only set FKs, NOT navigation properties
                var cartItem = new CartItem
                {
                    CartId = cart.Id,
                    ProductId = request.ProductId,
                    Quantity = request.Quantity,
                    Price = product.Price,
                    TotalPrice = product.Price * request.Quantity
                };

                _uow.Carts.CreateCartItem(cartItem);
            }

            // Save cart item changes first
            await _uow.SaveChangesAsync();

            // Recalculate cart totals after saving cart items
            await RecalculateCartTotalsAsync(cart.Id);

            await _uow.SaveChangesAsync();
            await transaction.CommitAsync();

            return cart.Id;
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    public async Task<GetCartResponse> GetCartAsync(int userId, GetCartRequest request)
    {
        var cart = await _uow.Carts.GetCartByUserIdAsync(userId);

        if (cart == null)
        {
            return new GetCartResponse
            {
                Page = request.Page ?? 1,
                Limit = request.Limit ?? 10,
                Total = 0,
                TotalPrice = 0,
                TotalItems = 0,
                Items = Array.Empty<CartItemResponse>()
            };
        }

        // Build optimized query with only necessary fields
        var query = _uow.Carts.GetCartItemsQueryable(cart.Id);

        // Apply sorting
        query = ApplySorting(query, request.SortBy ?? CartSortBy.CREATE_AT_DESC);

        // Get total count before pagination
        var total = await query.CountAsync();

        // Apply pagination
        int page = request.Page ?? 1;
        int limit = request.Limit ?? 10;
        query = query.Skip((page - 1) * limit).Take(limit);

        // Project to DTO with only required fields
        var items = await query.Select(x => new CartItemResponse
        {
            Id = x.Id,
            ProductId = x.ProductId,
            ProductName = x.Product!.Name,
            ProductSlug = x.Product.Slug,
            ProductImage = x.Product.Image,
            Price = x.Price,
            Quantity = x.Quantity,
            TotalPrice = x.TotalPrice,
            StockQuantity = x.Product.StockQuantity,
            MaxQuantity = x.Product.StockQuantity,
            IsActive = x.Product.IsActive,
            CreateAt = x.CreateAt
        }).ToArrayAsync();

        return new GetCartResponse
        {
            Page = page,
            Limit = limit,
            Total = total,
            TotalPrice = cart.TotalPrice,
            TotalItems = cart.TotalItems,
            Items = items
        };
    }

    public async Task<int> RemoveCartItemAsync(int userId, int cartItemId)
    {
        // Get cart item with cart information
        var cartItem = await _uow.Carts.GetCartItemByIdAsync(cartItemId);

        if (cartItem == null)
            throw new NotFoundException("Cart item not found");

        // Security check: Verify the cart item belongs to the user
        if (cartItem.Cart!.UserId != userId)
            throw new UnauthorizedAccessException("You don't have permission to remove this item");

        using var transaction = await _uow.Carts.BeginTransactionAsync();

        try
        {
            _uow.Carts.DeleteCartItem(cartItem);
            
            // Save delete changes first
            await _uow.SaveChangesAsync();
            
            // Recalculate cart totals after deleting cart item
            await RecalculateCartTotalsAsync(cartItem.CartId);

            await _uow.SaveChangesAsync();
            await transaction.CommitAsync();

            return cartItemId;
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    private async Task RecalculateCartTotalsAsync(int cartId)
    {
        // Get cart items to calculate totals (AsNoTracking is fine here)
        var cartItems = await _uow.Carts.GetCartItemsQueryable(cartId).ToListAsync();

        // Calculate totals - totalItems is count of cart items (rows), not sum of quantities
        var totalItems = cartItems.Count;
        var totalPrice = cartItems.Sum(x => x.TotalPrice);

        // Update cart totals directly via repository method
        _uow.Carts.UpdateCartTotals(cartId, totalItems, totalPrice);
    }

    private IQueryable<CartItem> ApplySorting(IQueryable<CartItem> query, CartSortBy sortBy)
    {
        return sortBy switch
        {
            CartSortBy.CREATE_AT_ASC => query.OrderBy(x => x.CreateAt),
            CartSortBy.CREATE_AT_DESC => query.OrderByDescending(x => x.CreateAt),
            CartSortBy.PRICE_ASC => query.OrderBy(x => x.Price),
            CartSortBy.PRICE_DESC => query.OrderByDescending(x => x.Price),
            CartSortBy.QUANTITY_ASC => query.OrderBy(x => x.Quantity),
            CartSortBy.QUANTITY_DESC => query.OrderByDescending(x => x.Quantity),
            CartSortBy.PRODUCT_NAME_ASC => query.OrderBy(x => x.Product!.Name),
            CartSortBy.PRODUCT_NAME_DESC => query.OrderByDescending(x => x.Product!.Name),
            _ => query.OrderByDescending(x => x.CreateAt)
        };
    }

    public Task<int> GetTotalItemsInCartByUserIdAsync(int userId)
    {
        return _uow.Carts.GetTotalItemsInCartByUserIdAsync(userId);
    }

    public async Task<int> UpdateCartItemQuantityAsync(int userId, int cartItemId, UpdateQuantityRequest request)
    {
        // Load cart item WITH tracking for update, includes Cart for ownership check
        var cartItem = await _uow.Carts.GetCartItemByIdForUpdateAsync(cartItemId);

        if (cartItem == null)
            throw new NotFoundException("Cart item not found");

        if (cartItem.Cart == null)
            throw new NotFoundException("Cart not found");

        // Security check: Verify the cart item belongs to the user
        if (cartItem.Cart.UserId != userId)
            throw new UnauthorizedAccessException("You don't have permission to update this item");

        var product = await _uow.Products.GetByIdAsync(cartItem.ProductId);

        if (product == null)
            throw new NotFoundException("Product not found");

        if (request.Quantity > product.StockQuantity)
            throw new BadRequestException($"Insufficient stock. Available: {product.StockQuantity}");

        using var transaction = await _uow.Carts.BeginTransactionAsync();
        try
        {
            cartItem.Quantity = request.Quantity;
            cartItem.TotalPrice = cartItem.Price * request.Quantity;
            cartItem.UpdateAt = DateTime.UtcNow;

            _uow.Carts.UpdateCartItem(cartItem);

            // Save cart item changes first
            await _uow.SaveChangesAsync();

            // Recalculate cart totals after saving cart items
            await RecalculateCartTotalsAsync(cartItem.CartId);

            await _uow.SaveChangesAsync();
            await transaction.CommitAsync();

            return cartItem.Id;
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }
}
