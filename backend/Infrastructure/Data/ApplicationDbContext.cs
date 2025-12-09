using Microsoft.EntityFrameworkCore;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    // add DbSet model
    public DbSet<Category> Categories { get; set; }
    public DbSet<Product> Products { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderDetail> OrderDetails { get; set; }
    public DbSet<User> Users { get; set; }
    public DbSet<Cart> Carts { get; set; }
    public DbSet<CartItem> CartItems { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // config (optional)
        base.OnModelCreating(modelBuilder);

        // modelBuilder.Entity<Category>()
        // .HasIndex(c => new { c.Name, c.Slug })
        // .IsUnique()
        // .HasFilter("\"is_deleted\" = false");

        modelBuilder.Entity<Category>()
        .HasIndex(c => c.Name)
        .IsUnique()
        .HasFilter("\"is_deleted\" = false");

        modelBuilder.Entity<Category>()
        .HasIndex(c => c.Slug)
        .IsUnique()
        .HasFilter("\"is_deleted\" = false");
    }
}