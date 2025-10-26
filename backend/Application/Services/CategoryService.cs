
using Microsoft.EntityFrameworkCore;

public class CategoryService : ICategoryService
{
    private readonly IUnitOfWork _uow;
    private readonly ISlugService _slugService;
    public CategoryService(IUnitOfWork uow, ISlugService slugService)
    {
        _uow = uow;
        _slugService = slugService;
    }
    public async Task<int> CreateCategoryAsync(CreateCategoryRequest request)
    {
        var category = new Category
        {
            Name = request.Name,
            Description = request.Description,
            Slug = _slugService.GenerateSlug(request.Name),
            ParentId = request.ParentId
        };

        await _uow.Categories.CreateCategoryAsync(category);
        await _uow.SaveChangesAsync();
        return category.Id;
    }

    public async Task<GetCategoryResponse> GetCategoriesAsync(GetCategoryRequest request)
    {
        var query = _uow.Categories.GetQueryable();

        // get categories with parent = true
        if (request.isParent != null && request.isParent.Value)
        {
            query = query.Where(x => x.ParentId == null);
        }

        // search
        if (!string.IsNullOrEmpty(request.search))
        {
            query = query.Where(x => EF.Functions.ILike(x.Name, $"{request.search}%"));
        }

        // get total
        var total = await query.CountAsync();

        // pagination
        int page = request.page ?? 1;
        int limit = request.limit ?? 10;
        query = query.Skip((page - 1) * limit).Take(limit).OrderBy(x => x.Id);

        // response data
        var response = await query.Include(x => x.ParentCategory).Select(x => new CategoryResponse
        {
            Id = x.Id,
            Name = x.Name,
            Description = x.Description,
            Slug = x.Slug,
            ParentId = x.ParentId,
            IsActive = x.IsActive,
            // Parent = x.ParentCategory != null ? new CategoryResponse
            // {
            //     Id = x.ParentCategory.Id,
            //     Name = x.ParentCategory.Name,
            //     Description = x.ParentCategory.Description,
            //     Slug = x.ParentCategory.Slug,
            //     ParentId = x.ParentCategory.ParentId
            // } : null
        }).ToArrayAsync();

        var formatResponse = new GetCategoryResponse
        {
            Total = total,
            Page = page,
            Limit = limit,
            Categories = response
        };

        return formatResponse;
    }
}
