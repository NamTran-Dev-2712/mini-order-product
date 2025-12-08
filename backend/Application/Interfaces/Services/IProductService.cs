public interface IProductService
{
    Task<int> CreateProductAsync(CreateProductRequest request);
    Task<GetProductDetailResponse> GetProductDetailAsync(int id);
    Task<GetProductDetailResponse> GetProductDetailBySlugAsync(string slug);
    Task<GetProductResponse> GetProductsAsync(GetProductRequest request);
    Task<int> UpdateProductAsync(UpdateProductRequest request);
    Task<int> DeleteProductAsync(int id);
}
