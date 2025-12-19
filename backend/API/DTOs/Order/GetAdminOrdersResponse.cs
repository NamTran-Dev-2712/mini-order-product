public class GetAdminOrdersResponse
{
    public int Page { get; set; }
    public int Limit { get; set; }
    public int Total { get; set; }
    public AdminOrderResponse[] Orders { get; set; }
}
