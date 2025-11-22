using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

[Table("categories")]
public class Category
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    [Column("id")]
    public int Id { get; set; }

    [ForeignKey("ParentCategory")]
    [Column("parent_id")]
    public int? ParentId { get; set; }

    [Required]
    [MaxLength(100)]
    [Column("name")]
    public required string Name { get; set; }

    [Required]
    [MaxLength(100)]
    [Column("slug")]
    public required string Slug { get; set; }

    [MaxLength(500)]
    [Column("description")]
    public string? Description { get; set; }

    [Column("is_active")]
    public bool IsActive { get; set; } = false;
    [Column("is_deleted")]
    public bool IsDeleted { get; set; } = false;

    [Column("create_at")]
    public DateTime CreateAt { get; set; } = DateTime.UtcNow;

    [Column("update_at")]
    public DateTime? UpdateAt { get; set; }

    // Navigation properties
    public virtual Category? ParentCategory { get; set; }
    public virtual ICollection<Category>? ChildCategories { get; set; }
    public virtual ICollection<Product>? Products { get; set; }

    public void SetUpdateCategory(UpdateCategoryRequest request, ISlugService _slugService)
    {
        this.Name = request.Name;
        this.Description = request.Description ?? this.Description;
        this.IsActive = request.IsActive ?? this.IsActive;
        this.Slug = request.Slug ?? _slugService.GenerateSlug(request.Name.Trim());
        this.ParentId = request.ParentId;
        this.UpdateAt = DateTime.UtcNow;
    }
}


