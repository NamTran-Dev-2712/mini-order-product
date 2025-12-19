using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;

[ApiController]
[Route("api/admin/order")]
[Authorize(Roles = "ADMIN")]
public class AdminOrderController : BaseController
{
    private readonly IOrderService _orderService;

    public AdminOrderController(IOrderService orderService)
    {
        _orderService = orderService;
    }

    [HttpGet]
    public async Task<IActionResult> GetOrders([FromQuery] GetAdminOrdersRequest request)
    {
        var response = await _orderService.GetOrdersForAdminAsync(request);
        return Success(response);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetOrderDetail(int id)
    {
        var response = await _orderService.GetOrderDetailForAdminAsync(id);
        return Success(response);
    }

    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateOrderStatus(int id, [FromBody] UpdateOrderStatusRequest request, [FromServices] IValidator<UpdateOrderStatusRequest> validator)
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

        var orderId = await _orderService.UpdateOrderStatusByAdminAsync(id, request);
        return Success(orderId, "Order status updated successfully");
    }
}
