
using Microsoft.EntityFrameworkCore;

public class CategoryRepository : ICategoryRepository
{
    private readonly ApplicationDbContext _context;
    public CategoryRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public void CreateCategory(Category category)
    {
        _context.Categories.Add(category);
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

    public async Task<Category[]> GetChildCategoryAsync(int id)
    {
        return await _context.Categories.AsNoTracking().Where(x => x.ParentId == id).ToArrayAsync();
    }

    public void DeleteCategory(int id)
    {
        var category = _context.Categories.FirstOrDefault(x => x.Id == id);
        if (category != null)
        {
            category.IsDeleted = true;
            _context.Categories.Update(category);
        }
    }

    public void DeleteChildrenCategory(int id)
    {
        var children = _context.Categories.Where(x => x.ParentId == id).ToList();
        foreach (var child in children)
        {
            child.IsDeleted = true;
            _context.Categories.Update(child);
        }
    }

    public void UpdateCategory(Category category)
    {
        _context.Categories.Update(category);
    }

    public async Task<bool> IsChildCategoryAsync(int id)
    {
        return await _context.Categories.AnyAsync(x => x.ParentId == id);
    }

    public async Task<Category?> GetBySlugAsync(string slug)
    {
        return await _context.Categories.AsNoTracking().FirstOrDefaultAsync(x => x.Slug == slug);
    }
}
