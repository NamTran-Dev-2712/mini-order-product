public interface IProductService
{
    Task<int> CreateProductAsync(CreateProductRequest request);
    Task<GetProductResponse> GetProductsAsync(GetProductRequest request);
}
