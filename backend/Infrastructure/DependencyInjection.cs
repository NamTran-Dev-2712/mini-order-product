using Microsoft.EntityFrameworkCore;

public static class DependencyInjection
{
    public static void AddInfrastructureServices(this IServiceCollection services, IConfiguration configuration)
    {
        // setup DbContext
        services.AddDbContext<ApplicationDbContext>(options =>
            options.UseNpgsql(configuration.GetConnectionString("DefaultConnection")));

        // hash password service
        services.AddScoped<IPasswordHasherService, BCryptPasswordHasherService>();
    }
}
