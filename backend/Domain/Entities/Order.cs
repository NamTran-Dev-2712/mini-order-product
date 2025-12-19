using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

[Table("orders")]
public class Order
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    [Column("id")]
    public int Id { get; set; }

    [ForeignKey("User")]
    [Column("user_id")]
    public int UserId { get; set; }

    [Column("total_amount", TypeName = "decimal(10,2)")]
    public decimal TotalAmount { get; set; }

    [Column("shipping_fee", TypeName = "decimal(10,2)")]
    public decimal ShippingFee { get; set; }

    [Column("status")]
    public OrderStatus Status { get; set; } = OrderStatus.PENDING;

    [Required]
    [MaxLength(500)]
    [Column("shipping_address")]
    public required string ShippingAddress { get; set; }

    [Required]
    [MaxLength(20)]
    [Column("phone")]
    public required string Phone { get; set; }

    [MaxLength(1000)]
    [Column("note")]
    public string? Note { get; set; }

    [Column("create_at")]
    public DateTime CreateAt { get; set; } = DateTime.UtcNow;
    [Column("confirm_at")]
    public DateTime? ConfirmAt { get; set; }
    [Column("ship_at")]
    public DateTime? ShipAt { get; set; }
    [Column("complete_at")]
    public DateTime? CompleteAt { get; set; }
    [Column("cancel_at")]
    public DateTime? CancelAt { get; set; }
    [Column("update_at")]
    public DateTime? UpdateAt { get; set; }

    // Navigation properties
    public virtual User? User { get; set; }
    public virtual ICollection<OrderItem>? OrderItems { get; set; }
}
