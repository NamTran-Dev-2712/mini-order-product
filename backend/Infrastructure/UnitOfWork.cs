public class UnitOfWork : IUnitOfWork
{
    private readonly ApplicationDbContext _context;
    private readonly IUserRepository _userRepository;
    private readonly ICategoryRepository _categoryRepository;

    public UnitOfWork(ApplicationDbContext context, IUserRepository userRepository, ICategoryRepository categoryRepository)
    {
        _context = context;
        _userRepository = userRepository;
        _categoryRepository = categoryRepository;
    }

    public IUserRepository Users => _userRepository;
    public ICategoryRepository Categories => _categoryRepository;

    public async Task<int> SaveChangesAsync()
    {
        return await _context.SaveChangesAsync();
    }
}
