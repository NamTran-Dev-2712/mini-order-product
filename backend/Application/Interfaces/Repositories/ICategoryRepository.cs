public interface ICategoryRepository
{
    void CreateCategory(Category category);
    IQueryable<Category> GetQueryable();
    Task<Category[]> GetCategoryAsync();
    Task<Category?> GetByNameAsync(string name);
    Task<Category?> GetByIdAsync(int id);
    Task<Category?> GetBySlugAsync(string slug);
    Task<Category[]> GetChildCategoryAsync(int id);
    Task<bool> IsChildCategoryAsync(int id);
    void DeleteCategory(int id);
    void DeleteChildrenCategory(int id);
    void UpdateCategory(Category category);
}
