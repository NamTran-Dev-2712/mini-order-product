
using Application.Common.Exceptions;
using Microsoft.EntityFrameworkCore;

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

        // check category active
        var category = await _uow.Categories.GetByIdAsync(request.CategoryId);
        if (category == null || !category.IsActive)
        {
            throw new BadRequestException("Category is not active");
        }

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

    public async Task<int> DeleteProductAsync(int id)
    {
        _uow.Products.DeleteProduct(id);
        await _uow.SaveChangesAsync();
        return id;
    }

    public async Task<GetProductDetailResponse> GetProductDetailAsync(int id)
    {
        var product = await _uow.Products.GetByIdAsync(id);
        if (product == null)
        {
            throw new NotFoundException("Product not found");
        }

        var ParentCategoryId = await _uow.Categories.GetByIdAsync(product.CategoryId);

        return new GetProductDetailResponse
        {
            Id = product.Id,
            Name = product.Name,
            Description = product.Description,
            Slug = product.Slug,
            Image = product.Image,
            Price = product.Price,
            StockQuantity = product.StockQuantity,
            IsActive = product.IsActive,
            CategoryId = product.CategoryId,
            ParentCategoryId = ParentCategoryId?.ParentId ?? 0
        };
    }

    public async Task<GetProductDetailResponse> GetProductDetailBySlugAsync(string slug)
    {
        var product = await _uow.Products.GetBySlugAsync(slug);
        if (product == null)
        {
            throw new NotFoundException("Product not found");
        }

        var ParentCategoryId = await _uow.Categories.GetByIdAsync(product.CategoryId);

        return new GetProductDetailResponse
        {
            Id = product.Id,
            Name = product.Name,
            Description = product.Description,
            Slug = product.Slug,
            Image = product.Image,
            Price = product.Price,
            StockQuantity = product.StockQuantity,
            IsActive = product.IsActive,
            CategoryId = product.CategoryId,
            ParentCategoryId = ParentCategoryId?.ParentId ?? 0
        };
    }


    public async Task<GetProductResponse> GetProductsAsync(GetProductRequest request)
    {
        var query = _uow.Products.GetQueryable().Where(x => x.IsDeleted == false);

        // filter by isActive
        if (request.isActive != null)
        {
            query = query.Where(x => x.IsActive == request.isActive.Value);
        }

        // search
        if (!string.IsNullOrEmpty(request.search))
        {
            query = query.Where(x => EF.Functions.ILike(x.Name, $"{request.search}%"));
        }

        // filter by category
        if (request.categoryId != null)
        {
            var childCategories = await _uow.Categories.GetChildCategoryAsync(request.categoryId.Value);

            var ids = childCategories.Select(x => x.Id).ToArray();

            query = query.Where(x => ids.Contains(x.CategoryId));
        }

        // filter by price
        if (request.minPrice != null || request.maxPrice != null)
        {
            int minPrice = request.minPrice ?? 0;
            int maxPrice = request.maxPrice ?? int.MaxValue;

            query = query.Where(x => x.Price >= minPrice && x.Price <= maxPrice);
        }

        // filter by status
        if (request.status != null)
        {
            if (request.status == ProductStatus.OUT_OF_STOCK)
            {
                query = query.Where(x => x.StockQuantity == 0);
            }
            else if (request.status == ProductStatus.IN_STOCK)
            {
                query = query.Where(x => x.StockQuantity > 0);
            }
        }

        // get total
        var total = await query.CountAsync();

        // pagination
        int page = request.page ?? 1;
        int limit = request.limit ?? 10;
        query = query.OrderBy(x => x.Id);
        query = query.Skip((page - 1) * limit).Take(limit);

        // response data
        var response = await query.Include(x => x.Category).Select(x => new ProductResponse
        {
            Id = x.Id,
            Name = x.Name,
            Slug = x.Slug,
            IsActive = x.IsActive,
            CreateAt = x.CreateAt,
            Image = x.Image ?? "default.jpg",
            Price = x.Price,
            StockQuantity = x.StockQuantity,
            CategoryName = x.Category.Name,
        }).ToArrayAsync();

        return new GetProductResponse
        {
            Limit = limit,
            Page = page,
            Total = total,
            Products = response
        };
    }

    public async Task<int> UpdateProductAsync(UpdateProductRequest request)
    {
        var product = await _uow.Products.GetByIdAsync(request.Id);
        if (product == null) return 0;

        await product.SetUpdateProduct(request, _imageService);
        _uow.Products.UpdateProduct(product);

        await _uow.SaveChangesAsync();
        return product.Id;
    }
}
