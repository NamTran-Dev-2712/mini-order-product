using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

[Table("users")]
public class User
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    [Column("id")]
    public int Id { get; set; }

    [Required]
    [MaxLength(100)]
    [Column("username")]
    public required string Username { get; set; }

    [Required]
    [EmailAddress]
    [MaxLength(255)]
    [Column("email")]
    public required string Email { get; set; }

    [Required]
    [MaxLength(255)]
    [Column("password")]
    public required string Password { get; set; }

    [Required]
    [MaxLength(200)]
    [Column("full_name")]
    public required string FullName { get; set; }

    [Column("role")]
    public Role Role { get; set; } = Role.USER;

    [Column("is_active")]
    public bool IsActive { get; set; } = true;

    [Column("create_at")]
    public DateTime CreateAt { get; set; } = DateTime.UtcNow;

    [Column("update_at")]
    public DateTime? UpdateAt { get; set; }

    [Column("last_login")]
    public DateTime? LastLogin { get; set; }

    // Navigation properties
    public virtual ICollection<Cart>? Carts { get; set; }
    public virtual ICollection<Order>? Orders { get; set; }
}