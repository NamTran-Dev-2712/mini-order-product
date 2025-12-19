using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using System.Data;

public class CartRepository : ICartRepository
{
    private readonly ApplicationDbContext _context;

    public CartRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<Cart?> GetCartByUserIdAsync(int userId)
    {
        return await _context.Carts
            .AsNoTracking()
            .FirstOrDefaultAsync(x => x.UserId == userId);
    }

    public async Task<Cart?> GetCartByIdAsync(int cartId)
    {
        return await _context.Carts
            .FirstOrDefaultAsync(x => x.Id == cartId);
    }

    public async Task<CartItem?> GetCartItemByIdAsync(int cartItemId)
    {
        return await _context.CartItems
            .AsNoTracking()
            .Include(x => x.Cart)
            .FirstOrDefaultAsync(x => x.Id == cartItemId);
    }

    public async Task<CartItem?> GetCartItemByIdForUpdateAsync(int cartItemId)
    {
        return await _context.CartItems
            .Include(x => x.Cart)
            .FirstOrDefaultAsync(x => x.Id == cartItemId);
    }

    public async Task<CartItem?> GetCartItemByCartIdAndProductIdAsync(int cartId, int productId)
    {
        return await _context.CartItems
            .FirstOrDefaultAsync(x => x.CartId == cartId && x.ProductId == productId);
    }

    public IQueryable<CartItem> GetCartItemsQueryable(int cartId)
    {
        return _context.CartItems
            .AsNoTracking()
            .Where(x => x.CartId == cartId)
            .Include(x => x.Product);
    }

    public void CreateCart(Cart cart)
    {
        _context.Carts.Add(cart);
    }

    public void CreateCartItem(CartItem cartItem)
    {
        _context.CartItems.Add(cartItem);
    }

    public void UpdateCart(Cart cart)
    {
        _context.Carts.Update(cart);
    }

    public void UpdateCartTotals(int cartId, int totalItems, decimal totalPrice)
    {
        var cart = _context.Carts.Find(cartId);
        if (cart != null)
        {
            cart.TotalItems = totalItems;
            cart.TotalPrice = totalPrice;
            cart.UpdateAt = DateTime.UtcNow;
        }
    }

    public void UpdateCartItem(CartItem cartItem)
    {
        _context.CartItems.Update(cartItem);
    }

    public void DeleteCartItem(CartItem cartItem)
    {
        _context.CartItems.Remove(cartItem);
    }

    public async Task<IDbContextTransaction> BeginTransactionAsync()
    {
        return await _context.Database.BeginTransactionAsync(IsolationLevel.ReadCommitted);
    }

    public Task<int> GetTotalItemsInCartByUserIdAsync(int userId)
    {
        return _context.Carts
            .Where(x => x.UserId == userId)
            .Select(x => x.TotalItems)
            .FirstOrDefaultAsync();
    }
}
