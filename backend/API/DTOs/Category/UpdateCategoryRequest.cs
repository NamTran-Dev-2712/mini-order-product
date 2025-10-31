public class UpdateCategoryRequest : CreateCategoryRequest
{
    public int Id { get; set; }
    public bool? IsActive { get; set; }
}
