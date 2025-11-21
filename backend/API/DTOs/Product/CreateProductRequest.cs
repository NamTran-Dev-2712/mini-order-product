public class CreateProductRequest
{
    public required string Name { get; set; }
    public string? Slug { get; set; }
    public string? Description { get; set; }
    public required decimal Price { get; set; }
    public required IFormFile Image { get; set; }
    public required int StockQuantity { get; set; }
    public required bool IsActive { get; set; }
    public required int CategoryId { get; set; }
}
