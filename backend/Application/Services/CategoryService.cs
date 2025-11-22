
using Application.Common.Exceptions;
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
            Name = request.Name.Trim(),
            Description = request.Description != null ? request.Description.Trim() : null,
            Slug = request.Slug != null ? request.Slug.Trim() : _slugService.GenerateSlug(request.Name.Trim()),
            ParentId = request.ParentId
        };

        _uow.Categories.CreateCategory(category);
        await _uow.SaveChangesAsync();
        return category.Id;
    }

    public async Task<GetCategoryResponse> GetCategoriesAsync(GetCategoryRequest request)
    {
        var query = _uow.Categories.GetQueryable().Where(x => x.IsDeleted == false);

        // get categories with parent
        if (request.parentId != null)
        {
            query = query.Where(x => x.ParentId == request.parentId);
        }
        else
        {
            if (request.isParent != null && request.isParent.Value)
            {
                query = query.Where(x => x.ParentId == null);
            }
        }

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

        // get total
        var total = await query.CountAsync();

        // pagination
        int page = request.page ?? 1;
        int limit = request.limit ?? 10;
        query = query.OrderBy(x => x.Id);
        query = query.Skip((page - 1) * limit).Take(limit);

        // response data
        var response = await query.Include(x => x.ParentCategory).Select(x => new CategoryResponse
        {
            Id = x.Id,
            Name = x.Name,
            Description = x.Description,
            Slug = x.Slug,
            ParentId = x.ParentId,
            IsActive = x.IsActive,
            CreatedAt = x.CreateAt,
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

    public async Task<GetCategoryResponse> GetParentCategoriesAsync()
    {
        var query = _uow.Categories.GetQueryable().Where(x => x.ParentId == null).Where(x => x.IsDeleted == false);
        var total = await query.CountAsync();
        var response = await query.Select(x => new CategoryResponse
        {
            Id = x.Id,
            Name = x.Name,
            Description = x.Description,
            Slug = x.Slug,
            ParentId = x.ParentId,
            IsActive = x.IsActive,
            CreatedAt = x.CreateAt,
        }).ToArrayAsync();

        return new GetCategoryResponse
        {
            Total = total,
            Categories = response
        };
    }

    public async Task<int> DeleteCategoryAsync(int id)
    {
        // check if category has children
        var hasChildren = await IsCategoryHasChildrenAsync(id);
        if (hasChildren)
        {
            throw new BadRequestException("Category has children, cannot delete");
        }

        // check if category exists product
        // ...TODO

        _uow.Categories.DeleteCategory(id);
        await _uow.SaveChangesAsync();
        return id;
    }

    public async Task<int> UpdateCategoryAsync(UpdateCategoryRequest request)
    {
        var category = await _uow.Categories.GetByIdAsync(request.Id);

        // check if category exists
        if (category == null)
        {
            throw new NotFoundException("Category not found");
        }

        // check if category is root and trying to set parent
        bool isHasChildren = await IsCategoryHasChildrenAsync(request.Id);
        if (category.ParentId == null && request.ParentId != null && isHasChildren)
        {
            throw new BadRequestException("Cannot set parent category for root category");
        }

        category.SetUpdateCategory(request, _slugService);

        // check is active
        if (request.IsActive != null && request.IsActive.Value == true)
        {
            // category is child active but parent is not active
            if (!isHasChildren && category.ParentId != null)
            {
                var parent = await _uow.Categories.GetByIdAsync(category.ParentId.Value);
                if (parent != null && !parent.IsActive)
                {
                    throw new BadRequestException("Parent category is not active");
                }
            }
        }

        _uow.Categories.UpdateCategory(category);
        await _uow.SaveChangesAsync();
        return category.Id;
    }

    public async Task<bool> IsCategoryHasChildrenAsync(int id)
    {
        return await _uow.Categories.GetQueryable().AnyAsync(x => x.ParentId == id);
    }
}
