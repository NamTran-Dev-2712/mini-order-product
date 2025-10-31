public interface ICategoryService
{
    Task<int> CreateCategoryAsync(CreateCategoryRequest request);
    Task<GetCategoryResponse> GetCategoriesAsync(GetCategoryRequest request);
    Task<GetCategoryResponse> GetParentCategoriesAsync();
    Task<int> DeleteCategoryAsync(int id);
    Task<int> UpdateCategoryAsync(UpdateCategoryRequest request);
}
