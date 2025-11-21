public interface IProductRepository
{
    void CreateProduct(Product product);
    IQueryable<Product> GetQueryable();
    Task<Product[]> GetProductAsync();
    Task<Product?> GetByNameAsync(string name);
    Task<Product?> GetBySlugAsync(string slug);
    Task<Product?> GetByIdAsync(int id);
    void DeleteProduct(int id);
    void UpdateProduct(Product product);
}
