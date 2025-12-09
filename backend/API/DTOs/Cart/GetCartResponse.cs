public class GetCartResponse
{
    public int Page { get; set; }
    public int Limit { get; set; }
    public int Total { get; set; }
    public decimal TotalPrice { get; set; }
    public int TotalItems { get; set; }
    public CartItemResponse[] Items { get; set; }
}
