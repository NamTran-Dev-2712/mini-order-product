public class UnitOfWork : IUnitOfWork
{
    private readonly ApplicationDbContext _context;
    private readonly IUserRepository _userRepository;
    private readonly ICategoryRepository _categoryRepository;
    private readonly IProductRepository _productRepository;
    private readonly ICartRepository _cartRepository;
    private readonly IOrderRepository _orderRepository;

    public UnitOfWork(ApplicationDbContext context, IUserRepository userRepository, ICategoryRepository categoryRepository, IProductRepository productRepository, ICartRepository cartRepository, IOrderRepository orderRepository)
    {
        _context = context;
        _userRepository = userRepository;
        _categoryRepository = categoryRepository;
        _productRepository = productRepository;
        _cartRepository = cartRepository;
        _orderRepository = orderRepository;
    }

    public IUserRepository Users => _userRepository;
    public ICategoryRepository Categories => _categoryRepository;
    public IProductRepository Products => _productRepository;
    public ICartRepository Carts => _cartRepository;
    public IOrderRepository Orders => _orderRepository;

    public async Task<int> SaveChangesAsync()
    {
        return await _context.SaveChangesAsync();
    }
}
