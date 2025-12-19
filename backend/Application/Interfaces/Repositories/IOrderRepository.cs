using Microsoft.EntityFrameworkCore.Storage;

public interface IOrderRepository
{
    Task<Order?> GetOrderByIdAsync(int orderId);
    Task<Order?> GetOrderByIdWithItemsAsync(int orderId);
    IQueryable<Order> GetOrdersQueryable(int userId);
    IQueryable<Order> GetAllOrdersQueryable();
    void CreateOrder(Order order);
    void CreateOrderItem(OrderItem orderItem);
    void UpdateOrder(Order order);
    Task<IDbContextTransaction> BeginTransactionAsync();
}
