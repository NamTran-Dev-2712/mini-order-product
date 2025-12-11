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
    private readonly ICartService _cartService;

    public AuthController(IJwtService jwtService, ICookieService cookieService, IAuthService authService, ICartService cartService)
    {
        _jwtService = jwtService;
        _cookieService = cookieService;
        _authService = authService;
        _cartService = cartService;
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
            Username = user.Username,
            TotalCart = await _cartService.GetTotalItemsInCartByUserIdAsync(user.Id)
        };

        return Success(response, "Profile success");
    }

    [HttpPost("refresh-token")]
    public async Task<IActionResult> RefreshToken()
    {
        Console.WriteLine("Refresh token called");

        // Get refresh token from cookie
        var refreshToken = Request.Cookies["refresh_token"];

        if (string.IsNullOrEmpty(refreshToken))
            return Unauthorized("Refresh token not found");

        // Validate refresh token
        var principal = _jwtService.ValidateToken(refreshToken);

        if (principal == null)
            return Unauthorized("Invalid refresh token");

        // Extract claims from the validated token
        var userId = principal.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        var email = principal.FindFirst(ClaimTypes.Email)?.Value;
        var fullName = principal.FindFirst(ClaimTypes.Name)?.Value;
        var role = principal.FindFirst(ClaimTypes.Role)?.Value;

        if (string.IsNullOrEmpty(userId))
            return Unauthorized("Invalid token claims");

        // Verify user still exists
        var user = await _authService.GetUserIdAsync(int.Parse(userId));
        if (user == null)
            return Unauthorized("User not found");

        // Generate new tokens with fresh claims
        var claims = new List<Claim>
        {
            new Claim(ClaimTypes.Name, fullName ?? user.FullName),
            new Claim(ClaimTypes.Email, email ?? user.Email),
            new Claim(ClaimTypes.NameIdentifier, userId),
            new Claim(ClaimTypes.Role, role ?? user.Role.ToString())
        };

        var newAccessToken = _jwtService.GenerateAccessToken(claims);
        var newRefreshToken = _jwtService.GenerateRefreshToken(claims);

        // Set new tokens in cookies
        _cookieService.SetAuthCookie(Response, newAccessToken, newRefreshToken);

        Console.WriteLine("Tokens refreshed successfully");

        return Success("Tokens refreshed successfully");
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        _cookieService.DeleteAuthCookie(Response);
        return Success("Logout success");
    }
}
