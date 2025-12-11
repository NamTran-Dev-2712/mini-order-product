public class GetOrderRequest
{
    public int? Page { get; set; } = 1;
    public int? Limit { get; set; } = 10;
    public OrderStatus? Status { get; set; }
    public OrderSortBy? SortBy { get; set; } = OrderSortBy.CREATE_AT_DESC;
}
