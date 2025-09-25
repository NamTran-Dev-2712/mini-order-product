using FluentValidation;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;

[ApiController]
[Route("api/auth")]
public class AuthController : BaseController
{
    private readonly ApplicationDbContext _context;
    private readonly IPasswordHasherService _passwordHasherService;
    private readonly IAuthService _authService;

    public AuthController(ApplicationDbContext context, IPasswordHasherService passwordHasherService, IAuthService authService)
    {
        _context = context;
        _passwordHasherService = passwordHasherService;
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
}
