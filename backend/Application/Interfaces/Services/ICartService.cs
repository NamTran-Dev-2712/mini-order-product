public interface ICartService
{
    Task<int> AddToCartAsync(int userId, AddToCartRequest request);
    Task<GetCartResponse> GetCartAsync(int userId, GetCartRequest request);
    Task<int> RemoveCartItemAsync(int userId, int cartItemId);
    Task<int> GetTotalItemsInCartByUserIdAsync(int userId);
    Task<int> UpdateCartItemQuantityAsync(int userId, int cartItemId, UpdateQuantityRequest request);
}
