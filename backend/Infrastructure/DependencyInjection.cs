using Microsoft.EntityFrameworkCore;

public static class DependencyInjection
{
    public static void AddInfrastructureServices(this IServiceCollection services, IConfiguration configuration)
    {
        // setup DbContext
        services.AddDbContext<ApplicationDbContext>(options =>
            options.UseNpgsql(configuration.GetConnectionString("DefaultConnection")));

        // repositores
        services.AddScoped<IUserRepository, UserRepository>();
        services.AddScoped<IUnitOfWork, UnitOfWork>();

        // services
        services.AddScoped<IAuthService, AuthService>();

        // hash password service
        services.AddScoped<IPasswordHasherService, BCryptPasswordHasherService>();
    }
}
