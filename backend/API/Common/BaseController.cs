using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public abstract class BaseController : ControllerBase
{
    protected IActionResult Success<T>(T data, string message = "")
        => Ok(ApiResponse<T>.Ok(data, message));

    protected IActionResult Error(string message, int statusCode = 400)
        => StatusCode(statusCode, ApiResponse<string>.Fail(message));
}
