public class GetAdminOrdersRequest
{
    public int? Page { get; set; }
    public int? Limit { get; set; }
    public OrderStatus? Status { get; set; }
    public string? Search { get; set; }
    public DateTime? FromDate { get; set; }
    public DateTime? ToDate { get; set; }
    public OrderSortBy? SortBy { get; set; }
}
