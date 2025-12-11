public class GetOrderResponse
{
    public int Page { get; set; }
    public int Limit { get; set; }
    public int Total { get; set; }
    public OrderResponse[] Orders { get; set; }
}
