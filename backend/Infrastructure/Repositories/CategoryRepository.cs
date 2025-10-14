
using Microsoft.EntityFrameworkCore;

public class CategoryRepository : ICategoryRepository
{
    private readonly ApplicationDbContext _context;
    public CategoryRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<int> CreateCategoryAsync(Category category)
    {
        _context.Categories.Add(category);
        return await _context.SaveChangesAsync();
    }

    public IQueryable<Category> GetQueryable()
    {
        return _context.Categories;
    }

    public async Task<Category[]> GetCategoryAsync()
    {
        return await _context.Categories.AsNoTracking().ToArrayAsync();
    }

    public async Task<Category?> GetByNameAsync(string name)
    {
        return await _context.Categories.AsNoTracking().FirstOrDefaultAsync(x => x.Name == name);
    }

    public async Task<Category?> GetByIdAsync(int id)
    {
        return await _context.Categories.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id);
    }
}
