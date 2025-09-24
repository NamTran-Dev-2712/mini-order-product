
public class UserRepository : IUserRepository
{
    private readonly ApplicationDbContext _context;
    private readonly IPasswordHasherService passwordHasherService;

    public UserRepository(ApplicationDbContext context, IPasswordHasherService passwordHasherService)
    {
        _context = context;
        this.passwordHasherService = passwordHasherService;
    }

    public async Task<int> CreateUserAsync(User user)
    {
        user.Password = passwordHasherService.HashPassword(user.Password);
        _context.Users.Add(user);
        return await _context.SaveChangesAsync();
    }

    public async Task<User?> GetUserByIdAsync(int id)
    {
        return await _context.Users.FindAsync(id);
    }
}
