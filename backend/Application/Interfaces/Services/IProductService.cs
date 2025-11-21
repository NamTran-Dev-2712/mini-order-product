public interface IProductService
{
    Task<int> CreateProductAsync(CreateProductRequest request);
}
