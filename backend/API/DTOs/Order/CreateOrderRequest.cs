using System.ComponentModel.DataAnnotations;

public class CreateOrderRequest
{
    [Required(ErrorMessage = "Shipping address is required")]
    [MaxLength(500, ErrorMessage = "Shipping address cannot exceed 500 characters")]
    public required string ShippingAddress { get; set; }

    [Required(ErrorMessage = "Phone number is required")]
    [MaxLength(20, ErrorMessage = "Phone number cannot exceed 20 characters")]
    [Phone(ErrorMessage = "Invalid phone number format")]
    public required string Phone { get; set; }

    [MaxLength(1000, ErrorMessage = "Note cannot exceed 1000 characters")]
    public string? Note { get; set; }
}
