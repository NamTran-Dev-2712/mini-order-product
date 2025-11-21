public class UnitOfWork : IUnitOfWork
{
    private readonly ApplicationDbContext _context;
    private readonly IUserRepository _userRepository;
    private readonly ICategoryRepository _categoryRepository;
    private readonly IProductRepository _productRepository;

    public UnitOfWork(ApplicationDbContext context, IUserRepository userRepository, ICategoryRepository categoryRepository, IProductRepository productRepository)
    {
        _context = context;
        _userRepository = userRepository;
        _categoryRepository = categoryRepository;
        _productRepository = productRepository;
    }

    public IUserRepository Users => _userRepository;
    public ICategoryRepository Categories => _categoryRepository;
    public IProductRepository Products => _productRepository;

    public async Task<int> SaveChangesAsync()
    {
        return await _context.SaveChangesAsync();
    }
}
