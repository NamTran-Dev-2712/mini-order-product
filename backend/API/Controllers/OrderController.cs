using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;

[ApiController]
[Route("api/order")]
[Authorize]
public class OrderController : BaseController
{
    private readonly IOrderService _orderService;

    public OrderController(IOrderService orderService)
    {
        _orderService = orderService;
    }

    [HttpPost]
    [Authorize(Roles = "USER")]
    public async Task<IActionResult> CreateOrder([FromBody] CreateOrderRequest request, [FromServices] IValidator<CreateOrderRequest> validator)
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

        var orderId = await _orderService.CreateOrderAsync(userId.Value, request);
        return Success(orderId, "Order created successfully");
    }

    [HttpGet]
    [Authorize(Roles = "USER")]
    public async Task<IActionResult> GetOrders([FromQuery] GetOrderRequest request)
    {
        var userId = HttpContext.GetUserId();

        if (userId == null)
            return Unauthorized("Invalid token");

        var response = await _orderService.GetOrdersAsync(userId.Value, request);
        return Success(response);
    }

    [HttpGet("{id}")]
    [Authorize(Roles = "USER")]
    public async Task<IActionResult> GetOrderDetail(int id)
    {
        var userId = HttpContext.GetUserId();

        if (userId == null)
            return Unauthorized("Invalid token");

        var response = await _orderService.GetOrderDetailAsync(userId.Value, id);
        return Success(response);
    }

    [HttpPut("{id}/cancel")]
    [Authorize(Roles = "USER")]
    public async Task<IActionResult> CancelOrder(int id)
    {
        var userId = HttpContext.GetUserId();

        if (userId == null)
            return Unauthorized("Invalid token");

        var orderId = await _orderService.CancelOrderByUserAsync(userId.Value, id);
        return Success(orderId, "Order cancelled successfully");
    }
}
