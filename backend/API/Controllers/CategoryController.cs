using FluentValidation;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;

[ApiController]
[Route("api/category")]
public class CategoryController : BaseController
{
    private readonly ApplicationDbContext _context;
    private readonly ICategoryService _categoryService;

    public CategoryController(ApplicationDbContext context, ICategoryService categoryService)
    {
        _context = context;
        _categoryService = categoryService;
    }

    [HttpPost("")]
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
}
