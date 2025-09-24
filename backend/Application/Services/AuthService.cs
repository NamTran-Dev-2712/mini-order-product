
public class AuthService : IAuthService
{
    private readonly IUnitOfWork _uow;
    private readonly IPasswordHasherService _passwordHasherService;

    public AuthService(IUnitOfWork uow, IPasswordHasherService passwordHasherService)
    {
        _uow = uow;
        _passwordHasherService = passwordHasherService;
    }

    public async Task<int> RegisterAsync(RegisterRequest request)
    {
        var user = new User
        {
            Username = request.Username,
            Email = request.Email,
            Password = _passwordHasherService.HashPassword(request.Password),
            FullName = request.FullName
        };

        await _uow.Users.CreateUserAsync(user);
        return user.Id;
    }
}
