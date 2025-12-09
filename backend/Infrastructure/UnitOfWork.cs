public class UnitOfWork : IUnitOfWork
{
    private readonly ApplicationDbContext _context;
    private readonly IUserRepository _userRepository;
    private readonly ICategoryRepository _categoryRepository;
    private readonly IProductRepository _productRepository;
    private readonly ICartRepository _cartRepository;

    public UnitOfWork(ApplicationDbContext context, IUserRepository userRepository, ICategoryRepository categoryRepository, IProductRepository productRepository, ICartRepository cartRepository)
    {
        _context = context;
        _userRepository = userRepository;
        _categoryRepository = categoryRepository;
        _productRepository = productRepository;
        _cartRepository = cartRepository;
    }

    public IUserRepository Users => _userRepository;
    public ICategoryRepository Categories => _categoryRepository;
    public IProductRepository Products => _productRepository;
    public ICartRepository Carts => _cartRepository;

    public async Task<int> SaveChangesAsync()
    {
        return await _context.SaveChangesAsync();
    }
}
