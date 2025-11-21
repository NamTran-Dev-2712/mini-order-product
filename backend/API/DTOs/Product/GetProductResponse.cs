public class GetProductResponse
{
    public int Total { get; set; }
    public int Page { get; set; }
    public int Limit { get; set; }
    public required ProductResponse[] Products { get; set; }
}
