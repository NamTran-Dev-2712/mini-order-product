public class AdminOrderResponse
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string UserName { get; set; }
    public string UserEmail { get; set; }
    public decimal TotalAmount { get; set; }
    public decimal ShippingFee { get; set; }
    public OrderStatus Status { get; set; }
    public string ShippingAddress { get; set; }
    public string Phone { get; set; }
    public string? Note { get; set; }
    public int TotalItems { get; set; }
    public DateTime CreateAt { get; set; }
    public DateTime? UpdateAt { get; set; }
}
