public class GetCartRequest
{
    public int? Page { get; set; } = 1;
    public int? Limit { get; set; } = 10;
    public CartSortBy? SortBy { get; set; } = CartSortBy.CREATE_AT_DESC;
}
