public class GetProductRequest
{
    private int? _page;
    private int? _limit;

    public int? page
    {
        get => _page ?? 1;
        set => _page = value;
    }

    public int? limit
    {
        get => _limit ?? 10;
        set => _limit = value;
    }

    public int? minPrice { get; set; }
    public int? maxPrice { get; set; }

    public string? search { get; set; }
    public bool? isActive { get; set; }
    public int? categoryId { get; set; }
    public ProductStatus? status { get; set; }
}
