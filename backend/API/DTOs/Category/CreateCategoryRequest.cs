public class CreateCategoryRequest
{
    public int? ParentId { get; set; }
    public required string Name { get; set; }
    public string? Slug { get; set; }
    public string? Description { get; set; }
}
