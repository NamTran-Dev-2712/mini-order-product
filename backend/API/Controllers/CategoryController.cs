using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;

[ApiController]
[Route("api/category")]
public class CategoryController : BaseController
{
    private readonly ICategoryService _categoryService;

    public CategoryController(ICategoryService categoryService)
    {
        _categoryService = categoryService;
    }

    [HttpPost("")]
    [Authorize(Roles = "ADMIN")]
    public async Task<IActionResult> CreateCategory([FromBody] CreateCategoryRequest request, [FromServices] IValidator<CreateCategoryRequest> validator)
    {
        var validationResult = await validator.ValidateAsync(request);
        if (!validationResult.IsValid)
        {
            var modelState = new ModelStateDictionary();
            foreach (var error in validationResult.Errors)
            {
                modelState.AddModelError(error.PropertyName, error.ErrorMessage);
            }
            return ValidationErrors(modelState);
        }
        var categoryId = await _categoryService.CreateCategoryAsync(request);
        return Success(categoryId, "Category created successfully");
    }

    [HttpGet("")]
    public async Task<IActionResult> GetCategories([FromQuery] GetCategoryRequest request, [FromServices] IValidator<GetCategoryRequest> validator)
    {
        var validationResult = await validator.ValidateAsync(request);
        if (!validationResult.IsValid)
        {
            var modelState = new ModelStateDictionary();
            foreach (var error in validationResult.Errors)
            {
                modelState.AddModelError(error.PropertyName, error.ErrorMessage);
            }
            return ValidationErrors(modelState);
        }
        var categories = await _categoryService.GetCategoriesAsync(request);
        return Success(categories, "Categories retrieved successfully");
    }

    [HttpGet("parent")]
    public async Task<IActionResult> GetParentCategories()
    {
        var categories = await _categoryService.GetParentCategoriesAsync();
        return Success(categories, "Categories retrieved successfully");
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "ADMIN")]
    public async Task<IActionResult> DeleteCategory(int id)
    {
        var categoryId = await _categoryService.DeleteCategoryAsync(id);
        return Success(categoryId, "Category deleted successfully");
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "ADMIN")]
    public async Task<IActionResult> UpdateCategory(int id, UpdateCategoryRequest request, [FromServices] IValidator<UpdateCategoryRequest> validator)
    {
        request.Id = id;
        var validationResult = await validator.ValidateAsync(request);
        if (!validationResult.IsValid)
        {
            var modelState = new ModelStateDictionary();
            foreach (var error in validationResult.Errors)
            {
                modelState.AddModelError(error.PropertyName, error.ErrorMessage);
            }
            return ValidationErrors(modelState);
        }
        await _categoryService.UpdateCategoryAsync(request);
        return Success(request.Id, "Category updated successfully");
    }
}
