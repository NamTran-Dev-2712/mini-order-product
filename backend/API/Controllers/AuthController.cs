using System.Security.Claims;
using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;

[ApiController]
[Route("api/auth")]
public class AuthController : BaseController
{
    private readonly IJwtService _jwtService;
    private readonly ICookieService _cookieService;
    private readonly IAuthService _authService;

    public AuthController(IJwtService jwtService, ICookieService cookieService, IAuthService authService)
    {
        _jwtService = jwtService;
        _cookieService = cookieService;
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request, [FromServices] IValidator<RegisterRequest> validator)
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

        var user = await _authService.RegisterAsync(request);
        return Success(user, "Register success");
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request, [FromServices] IValidator<LoginRequest> validator)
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

        LoginResponse response = await _authService.LoginAsync(request);

        var claims = new List<Claim>
        {
            new Claim(ClaimTypes.Name, response.FullName),
            new Claim(ClaimTypes.Email, response.Email),
            new Claim(ClaimTypes.NameIdentifier, response.UserId.ToString()),
            new Claim(ClaimTypes.Role, response.Role)
        };

        var accessToken = _jwtService.GenerateAccessToken(claims);
        var refreshToken = _jwtService.GenerateRefreshToken(claims);

        // set token in cookie
        _cookieService.SetAuthCookie(Response, accessToken, refreshToken);

        return Success(response, "Login success");
    }

    [HttpGet("profile")]
    [Authorize]
    public async Task<IActionResult> GetProfile()
    {
        var userId = HttpContext.GetUserId();

        if (userId == null)
            return Unauthorized("Invalid token");

        var user = await _authService.GetUserIdAsync(userId.Value);

        if (user == null)
            return NotFound("User not found");

        var response = new LoginResponse
        {
            UserId = user.Id,
            Email = user.Email,
            FullName = user.FullName,
            Role = user.Role.ToString(),
            Username = user.Username
        };

        return Success(response, "Profile success");
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        _cookieService.DeleteAuthCookie(Response);
        return Success("Logout success");
    }
}
