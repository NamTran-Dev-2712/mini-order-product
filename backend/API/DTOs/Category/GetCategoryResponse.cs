public class GetCategoryResponse
{
    public int Total { get; set; }
    public int Page { get; set; }
    public int Limit { get; set; }
    public required CategoryResponse[] Categories { get; set; }
}
