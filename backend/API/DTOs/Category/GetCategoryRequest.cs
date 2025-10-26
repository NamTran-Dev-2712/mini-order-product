public class GetCategoryRequest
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

    public string? search { get; set; }
    public bool? _isParent;
    public bool? isParent
    {
        get => _isParent ?? false;
        set => _isParent = value;
    }

    public bool? isActive { get; set; }
    public int? parentId { get; set; }
}
