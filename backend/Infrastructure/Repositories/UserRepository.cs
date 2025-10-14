
using Microsoft.EntityFrameworkCore;

public class UserRepository : IUserRepository
{
    private readonly ApplicationDbContext _context;
    private readonly IPasswordHasherService passwordHasherService;

    public UserRepository(ApplicationDbContext context, IPasswordHasherService passwordHasherService)
    {
        _context = context;
        this.passwordHasherService = passwordHasherService;
    }

    public void CreateUserAsync(User user)
    {
        user.Password = passwordHasherService.HashPassword(user.Password);
        _context.Users.Add(user);
    }

    public async Task<User?> GetUserByEmailAsync(string email)
    {
        return await _context.Users.FirstOrDefaultAsync(x => x.Email == email);
    }

    public async Task<User?> GetUserByIdAsync(int id)
    {
        return await _context.Users.FindAsync(id);
    }

    public async Task<User?> GetUserByUsernameAsync(string username)
    {
        return await _context.Users.FirstOrDefaultAsync(x => x.Username == username);
    }
}
