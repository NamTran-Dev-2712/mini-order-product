
using Application.Common.Exceptions;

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
            Password = request.Password,
            FullName = request.FullName
        };

        _uow.Users.CreateUser(user);
        await _uow.SaveChangesAsync();
        return user.Id;
    }

    public async Task<LoginResponse> LoginAsync(LoginRequest request)
    {
        var user = await _uow.Users.GetUserByUsernameAsync(request.Username);
        if (user == null)
        {
            throw new BadRequestException("User not found");
        }

        bool checkPassword = _passwordHasherService.VerifyPassword(request.Password, user.Password);

        if (!checkPassword)
        {
            throw new BadRequestException("Invalid password");
        }

        LoginResponse response = new LoginResponse
        {
            UserId = user.Id,
            Username = user.Username,
            Email = user.Email,
            FullName = user.FullName,
            Role = user.Role.ToString(),
            TotalCart = await _uow.Carts.GetTotalItemsInCartByUserIdAsync(user.Id)
        };

        return response;
    }

    public async Task<User?> GetUserIdAsync(int id)
    {
        var user = await _uow.Users.GetUserByIdAsync(id);
        return user;
    }
}