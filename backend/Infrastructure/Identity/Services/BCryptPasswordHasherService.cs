public class BCryptPasswordHasherService : IPasswordHasherService
{
    public string HashPassword(string password)
    {
        // WorkFactor too high can cause issues with performance (12 is a good balance)
        return BCrypt.Net.BCrypt.HashPassword(password, workFactor: 12);
    }

    public bool VerifyPassword(string hashedPassword, string providedPassword)
    {
        return BCrypt.Net.BCrypt.Verify(providedPassword, hashedPassword);
    }
}