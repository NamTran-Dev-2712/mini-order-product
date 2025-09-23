
public static class ServiceCollectionExtensions
{
    public static void AddSwagger(this IServiceCollection services)
    {
        services.AddEndpointsApiExplorer();
        services.AddSwaggerGen(c =>
        {
            c.SchemaFilter<EnumSchemaFilter>();
        });
    }

    public static void AddCorsPolicy(this IServiceCollection services, IConfiguration configuration)
    {
        var allowedOrigins = configuration.GetSection("AllowOrigin").Get<string[]>();
        services.AddCors(options =>
        {
            options.AddPolicy("Restricted", policy =>
            {
                policy.WithOrigins(allowedOrigins ?? Array.Empty<string>())
                      .AllowAnyMethod()
                      .AllowAnyHeader();
            });
        });

        services.AddCors(options =>
        {
            options.AddPolicy("Development", policy =>
            {
                policy.AllowAnyOrigin()
                      .AllowAnyMethod()
                      .AllowAnyHeader();
            });
        });
    }
}
