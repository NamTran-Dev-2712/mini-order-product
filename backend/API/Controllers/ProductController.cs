using System.Security.Claims;
using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;

[ApiController]
[Route("api/product")]
public class ProductController : BaseController
{
    private readonly IProductService _productService;

    public ProductController(IProductService productService)
    {
        _productService = productService;
    }

    [HttpPost()]
    [Authorize(Roles = "ADMIN")]
    public async Task<IActionResult> CreateProduct([FromForm] CreateProductRequest request, [FromServices] IValidator<CreateProductRequest> validator)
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
        var productId = await _productService.CreateProductAsync(request);
        return Success(productId, "Product created successfully");
    }

    [HttpGet("")]
    public async Task<IActionResult> GetProducts([FromQuery] GetProductRequest request, [FromServices] IValidator<GetProductRequest> validator)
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
        var response = await _productService.GetProductsAsync(request);
        return Success(response);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetProductDetail(int id)
    {
        var response = await _productService.GetProductDetailAsync(id);
        return Success(response);
    }

    [HttpGet("slug/{slug}")]
    public async Task<IActionResult> GetProductDetailBySlug(string slug)
    {
        var response = await _productService.GetProductDetailBySlugAsync(slug);
        return Success(response);
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "ADMIN")]
    public async Task<IActionResult> UpdateProduct(int id, [FromForm] UpdateProductRequest request, [FromServices] IValidator<UpdateProductRequest> validator)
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
        var response = await _productService.UpdateProductAsync(request);
        return Success(response);
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "ADMIN")]
    public async Task<IActionResult> DeleteProduct(int id)
    {
        var response = await _productService.DeleteProductAsync(id);
        return Success(response);
    }
}
