public interface IProductService
{
    Task<int> CreateProductAsync(CreateProductRequest request);
    Task<GetProductDetailResponse> GetProductDetailAsync(int id);
    Task<GetProductResponse> GetProductsAsync(GetProductRequest request);
}
