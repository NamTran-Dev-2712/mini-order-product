
using Application.Common.Exceptions;

public class ProductService : IProductService
{
    private readonly IUnitOfWork _uow;
    private readonly ISlugService _slugService;
    private readonly IImageService _imageService;

    public ProductService(IUnitOfWork uow, ISlugService slugService, IImageService imageService)
    {
        _uow = uow;
        _slugService = slugService;
        _imageService = imageService;
    }

    public async Task<int> CreateProductAsync(CreateProductRequest request)
    {
        var image = await _imageService.UploadImageAsync(request.Image);
        var product = new Product
        {
            Name = request.Name,
            Slug = request.Slug ?? _slugService.GenerateSlug(request.Name),
            Description = request.Description,
            Price = request.Price,
            Image = image,
            CategoryId = request.CategoryId,
            IsActive = request.IsActive,
            StockQuantity = request.StockQuantity
        };
        _uow.Products.CreateProduct(product);
        await _uow.SaveChangesAsync();
        return product.Id;
    }
}
