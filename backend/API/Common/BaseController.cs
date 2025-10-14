using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;

[ApiController]
[Route("api/[controller]")]
public abstract class BaseController : ControllerBase
{
    protected IActionResult Success(string message = "")
        => Ok(ApiResponse<string>.Ok(message));

    protected IActionResult Success<T>(T data, string message = "")
        => Ok(ApiResponse<T>.Ok(data, message));

    protected IActionResult Error(string message, int statusCode = 400)
        => StatusCode(statusCode, ApiResponse<string>.Fail(message));

    protected IActionResult ValidationErrors(ModelStateDictionary modelState)
        => BadRequest(ValidationErrorResponse.CreateFromModelState(modelState));
}
