public interface IAuthService
{
    Task<int> RegisterAsync(RegisterRequest request);
    Task<LoginResponse> LoginAsync(LoginRequest request);
    Task<User?> GetUserIdAsync(int id);
}
