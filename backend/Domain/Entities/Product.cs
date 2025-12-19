using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

[Table("products")]
public class Product
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    [Column("id")]
    public int Id { get; set; }

    [Required]
    [ForeignKey("Category")]
    [Column("category_id")]
    public int CategoryId { get; set; }

    [Required]
    [MaxLength(200)]
    [Column("name")]
    public required string Name { get; set; }

    [Required]
    [MaxLength(100)]
    [Column("slug")]
    public required string Slug { get; set; }

    [MaxLength(1000)]
    [Column("description")]
    public string? Description { get; set; }
    [Column("image")]
    public string? Image { get; set; }

    [Column("price", TypeName = "decimal(10,2)")]
    public decimal Price { get; set; }

    [Column("stock_quantity")]
    public int StockQuantity { get; set; } = 0;

    [Column("is_active")]
    public bool IsActive { get; set; } = false;

    [Column("is_deleted")]
    public bool IsDeleted { get; set; } = false;
    
    [Column("version")]
    [ConcurrencyCheck]
    public int Version { get; set; } = 1;

    [Column("create_at")]
    public DateTime CreateAt { get; set; } = DateTime.UtcNow;

    [Column("update_at")]
    public DateTime? UpdateAt { get; set; }

    // Navigation properties
    public virtual Category? Category { get; set; }
    public virtual ICollection<OrderItem>? OrderItems { get; set; }

    public async Task SetUpdateProduct(UpdateProductRequest request, IImageService imageService)
    {
        Name = request.Name;
        Slug = request.Slug;
        Description = request.Description;
        Price = request.Price;
        StockQuantity = request.StockQuantity;
        IsActive = request.IsActive;
        CategoryId = request.CategoryId;

        if (request.IsUpdateImage)
        {
            await imageService.DeleteImageAsync(Image ?? "");
            var imageUrl = await imageService.UploadImageAsync(request.Image);
            Image = imageUrl;
        }
    }
}
