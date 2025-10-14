public interface ICategoryRepository
{
    Task<int> CreateCategoryAsync(Category category);
    IQueryable<Category> GetQueryable();
    Task<Category[]> GetCategoryAsync();
    Task<Category?> GetByNameAsync(string name);
    Task<Category?> GetByIdAsync(int id);
}
