
using Microsoft.EntityFrameworkCore;

public class ProductRepository : IProductRepository
{
    private readonly ApplicationDbContext _context;
    public ProductRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public void CreateProduct(Product product)
    {
        _context.Products.Add(product);
    }

    public void DeleteProduct(int id)
    {
        var product = _context.Products.FirstOrDefault(x => x.Id == id);
        if (product != null)
        {
            product.IsDeleted = true;
            _context.Products.Update(product);
        }
    }

    public Task<Product?> GetByIdAsync(int id)
    {
        return _context.Products.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id);
    }

    public Task<Product?> GetByNameAsync(string name)
    {
        return _context.Products.AsNoTracking().FirstOrDefaultAsync(x => x.Name == name);
    }

    public Task<Product?> GetBySlugAsync(string slug)
    {
        return _context.Products.AsNoTracking().FirstOrDefaultAsync(x => x.Slug == slug);
    }

    public Task<Product[]> GetProductAsync()
    {
        throw new NotImplementedException();
    }

    public IQueryable<Product> GetQueryable()
    {
        return _context.Products.AsNoTracking();
    }

    public void UpdateProduct(Product product)
    {
        _context.Products.Update(product);
    }

    public async Task<Product?> GetByIdWithLockAsync(int id)
    {
        // Use raw SQL with FOR UPDATE to acquire row-level pessimistic lock
        // This prevents other transactions from reading or modifying this row
        // until current transaction commits or rolls back
        return await _context.Products
            .FromSqlRaw("SELECT * FROM products WHERE id = {0} FOR UPDATE", id)
            .FirstOrDefaultAsync();
    }

    public void UpdateProductStock(int productId, int quantityToDecrease)
    {
        var product = _context.Products.Find(productId);
        if (product != null)
        {
            product.StockQuantity -= quantityToDecrease;
        }
    }
}
