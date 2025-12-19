public interface IOrderService
{
    Task<int> CreateOrderAsync(int userId, CreateOrderRequest request);
    Task<GetOrderResponse> GetOrdersAsync(int userId, GetOrderRequest request);
    Task<GetOrderDetailResponse> GetOrderDetailAsync(int userId, int orderId);
    
    // Admin operations
    Task<GetAdminOrdersResponse> GetOrdersForAdminAsync(GetAdminOrdersRequest request);
    Task<GetOrderDetailResponse> GetOrderDetailForAdminAsync(int orderId);
    Task<int> UpdateOrderStatusByAdminAsync(int orderId, UpdateOrderStatusRequest request);
    
    // User operations
    Task<int> CancelOrderByUserAsync(int userId, int orderId);
}
