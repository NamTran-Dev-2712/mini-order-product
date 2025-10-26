public interface ICategoryService
{
    Task<int> CreateCategoryAsync(CreateCategoryRequest request);
    Task<GetCategoryResponse> GetCategoriesAsync(GetCategoryRequest request);
    Task<GetCategoryResponse> GetParentCategoriesAsync();
}
