public class GetProductResponse
{
    public int Total { get; set; }
    public int Page { get; set; }
    public int Limit { get; set; }
    public required ProductResponse[] Products { get; set; }
}

public class GetProductDetailResponse
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public required string Description { get; set; }
    public required string Slug { get; set; }
    public required string Image { get; set; }
    public decimal Price { get; set; }
    public int StockQuantity { get; set; }
    public bool IsActive { get; set; }
    public int CategoryId { get; set; }
    public int ParentCategoryId { get; set; }
}
