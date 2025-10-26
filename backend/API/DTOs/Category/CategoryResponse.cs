public class CategoryResponse
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public string? Description { get; set; }
    public string? Slug { get; set; }
    public int? ParentId { get; set; }
    public bool IsActive { get; set; }
    public DateTime CreatedAt { get; set; }
    public CategoryResponse? Parent { get; set; }
    public CategoryResponse[] Children { get; set; } = Array.Empty<CategoryResponse>();
}
