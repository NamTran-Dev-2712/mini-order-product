using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;

[ApiController]
[Route("api/cart")]
[Authorize]
public class CartController : BaseController
{
    private readonly ICartService _cartService;

    public CartController(ICartService cartService)
    {
        _cartService = cartService;
    }

    [HttpGet]
    [Authorize(Roles = "USER")]
    public async Task<IActionResult> GetCart([FromQuery] GetCartRequest request)
    {
        var userId = HttpContext.GetUserId();

        if (userId == null)
            return Unauthorized("Invalid token");

        var response = await _cartService.GetCartAsync(userId.Value, request);
        return Success(response);
    }

    [HttpPost]
    [Authorize(Roles = "USER")]
    public async Task<IActionResult> AddToCart([FromBody] AddToCartRequest request, [FromServices] IValidator<AddToCartRequest> validator)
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

        var userId = HttpContext.GetUserId();

        if (userId == null)
            return Unauthorized("Invalid token");

        var cartId = await _cartService.AddToCartAsync(userId.Value, request);
        return Success(cartId, "Product added to cart successfully");
    }

    [HttpPut("{id}/update-quantity")]
    [Authorize(Roles = "USER")]
    public async Task<IActionResult> UpdateCartItemQuantity(int id, [FromBody] UpdateQuantityRequest request, [FromServices] IValidator<UpdateQuantityRequest> validator)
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

        var userId = HttpContext.GetUserId();

        if (userId == null)
            return Unauthorized("Invalid token");

        var updatedCartItemId = await _cartService.UpdateCartItemQuantityAsync(userId.Value, id, request);
        return Success(updatedCartItemId, "Cart item quantity updated successfully");
    }

    [HttpDelete("{id}/item")]
    [Authorize(Roles = "USER")]
    public async Task<IActionResult> RemoveCartItem(int id)
    {
        var userId = HttpContext.GetUserId();

        if (userId == null)
            return Unauthorized("Invalid token");

        var cartItemId = await _cartService.RemoveCartItemAsync(userId.Value, id);
        return Success(cartItemId, "Cart item removed successfully");
    }
}
