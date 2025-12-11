public interface IOrderService
{
    Task<int> CreateOrderAsync(int userId, CreateOrderRequest request);
    Task<GetOrderResponse> GetOrdersAsync(int userId, GetOrderRequest request);
    Task<GetOrderDetailResponse> GetOrderDetailAsync(int userId, int orderId);
}
