using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

[Table("carts")]
public class Cart
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    [Column("id")]
    public int Id { get; set; }

    [Required]
    [ForeignKey("User")]
    [Column("user_id")]
    public required int UserId { get; set; }

    [Required]
    [Column("total_price", TypeName = "decimal(10,2)")]
    public decimal TotalPrice { get; set; } = 0;

    [Required]
    [Column("total_items")]
    public int TotalItems { get; set; } = 0;

    [Column("create_at")]
    public DateTime CreateAt { get; set; } = DateTime.UtcNow;

    [Column("update_at")]
    public DateTime? UpdateAt { get; set; }

    // Navigation properties
    public virtual required User User { get; set; }
    public virtual ICollection<CartItem>? CartItems { get; set; }
}