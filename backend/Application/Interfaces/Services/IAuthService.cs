public interface IAuthService
{
    Task<int> RegisterAsync(RegisterRequest request);
}
