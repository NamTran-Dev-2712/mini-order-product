using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using System.Data;

public class OrderRepository : IOrderRepository
{
    private readonly ApplicationDbContext _context;

    public OrderRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<Order?> GetOrderByIdAsync(int orderId)
    {
        return await _context.Orders
            .AsNoTracking()
            .FirstOrDefaultAsync(x => x.Id == orderId);
    }

    public async Task<Order?> GetOrderByIdWithItemsAsync(int orderId)
    {
        return await _context.Orders
            .AsNoTracking()
            .Include(x => x.OrderItems!)
                .ThenInclude(x => x.Product)
            .FirstOrDefaultAsync(x => x.Id == orderId);
    }

    public IQueryable<Order> GetOrdersQueryable(int userId)
    {
        return _context.Orders
            .AsNoTracking()
            .Where(x => x.UserId == userId);
    }

    public IQueryable<Order> GetAllOrdersQueryable()
    {
        return _context.Orders
            .AsNoTracking();
    }

    public void CreateOrder(Order order)
    {
        _context.Orders.Add(order);
    }

    public void CreateOrderItem(OrderItem orderItem)
    {
        _context.OrderItems.Add(orderItem);
    }

    public void UpdateOrder(Order order)
    {
        _context.Orders.Update(order);
    }

    public async Task<IDbContextTransaction> BeginTransactionAsync()
    {
        // Use Serializable isolation level for order creation to prevent:
        // - Phantom reads
        // - Non-repeatable reads
        // - Dirty reads
        // This ensures complete isolation when checking and updating product stock
        return await _context.Database.BeginTransactionAsync(IsolationLevel.Serializable);
    }
}
