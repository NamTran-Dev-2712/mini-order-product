using Microsoft.EntityFrameworkCore.Storage;

public interface IOrderRepository
{
    Task<Order?> GetOrderByIdAsync(int orderId);
    Task<Order?> GetOrderByIdWithItemsAsync(int orderId);
    IQueryable<Order> GetOrdersQueryable(int userId);
    void CreateOrder(Order order);
    void CreateOrderItem(OrderItem orderItem);
    Task<IDbContextTransaction> BeginTransactionAsync();
}
