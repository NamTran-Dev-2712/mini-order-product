public interface IProductRepository
{
    void CreateProduct(Product product);
    IQueryable<Product> GetQueryable();
    Task<Product[]> GetProductAsync();
    Task<Product?> GetByNameAsync(string name);
    Task<Product?> GetBySlugAsync(string slug);
    Task<Product?> GetByIdAsync(int id);
    Task<Product?> GetByIdWithLockAsync(int id);
    void UpdateProductStock(int productId, int quantityToDecrease);
    void DeleteProduct(int id);
    void UpdateProduct(Product product);
}
