public class GetOrderDetailResponse
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public decimal TotalAmount { get; set; }
    public decimal ShippingFee { get; set; }
    public string Status { get; set; }
    public string ShippingAddress { get; set; }
    public string Phone { get; set; }
    public string? Note { get; set; }
    public DateTime CreateAt { get; set; }
    public DateTime? ConfirmAt { get; set; }
    public DateTime? ShipAt { get; set; }
    public DateTime? CompleteAt { get; set; }
    public DateTime? CancelAt { get; set; }
    public DateTime? UpdateAt { get; set; }
    public OrderItemDetailResponse[] OrderItems { get; set; }
}
