using Microsoft.EntityFrameworkCore.Storage;

public interface ICartRepository
{
    Task<Cart?> GetCartByUserIdAsync(int userId);
    Task<Cart?> GetCartByIdAsync(int cartId);
    Task<CartItem?> GetCartItemByIdAsync(int cartItemId);
    Task<CartItem?> GetCartItemByIdForUpdateAsync(int cartItemId);
    Task<CartItem?> GetCartItemByCartIdAndProductIdAsync(int cartId, int productId);
    IQueryable<CartItem> GetCartItemsQueryable(int cartId);
    void CreateCart(Cart cart);
    void CreateCartItem(CartItem cartItem);
    void UpdateCart(Cart cart);
    void UpdateCartTotals(int cartId, int totalItems, decimal totalPrice);
    void UpdateCartItem(CartItem cartItem);
    void DeleteCartItem(CartItem cartItem);
    Task<IDbContextTransaction> BeginTransactionAsync();
    Task<int> GetTotalItemsInCartByUserIdAsync(int userId);
}
