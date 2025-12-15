
using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);

// setup swagger
builder.Services.AddSwagger();

// setup cors
builder.Services.AddCorsPolicy(builder.Configuration);

// infrastructure services
builder.Services.AddInfrastructureServices(builder.Configuration);

// config controllers
builder.Services.AddConfigControllers();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// app.UseHttpsRedirection();

if (app.Environment.IsProduction())
{
    app.UseCors("Restricted");
}
else
{
    app.UseCors("Development");
}

// check if uploads directory exists
var uploadsPath = Path.Combine(builder.Environment.ContentRootPath, "Uploads");
if (!Directory.Exists(uploadsPath))
{
    Directory.CreateDirectory(uploadsPath);
}

// health check
app.MapGet("/health", () => Results.Ok(new { status = "running" }));

// seed admin user
try
{
    using var scope = app.Services.CreateScope();
    var services = scope.ServiceProvider;

    var dataSeeder = services.GetRequiredService<IDataSeeder>();

    await dataSeeder.SeedAdminUserAsync();

    app.Logger.LogInformation("Admin user seeding completed successfully.");
}
catch (Exception ex)
{
    app.Logger.LogError(ex, "An error occurred while seeding the Admin user.");
}

// config static files
var staticFileSettings = builder.Configuration.GetSection("StaticFileSettings").Get<StaticFileSettings>();
app.UseStaticFiles(new StaticFileOptions
{
    FileProvider = new PhysicalFileProvider(
        Path.Combine(builder.Environment.ContentRootPath, staticFileSettings.ImagePath)),
    RequestPath = staticFileSettings.RequestPath
});

app.UseMiddleware<ExceptionMiddleware>();
app.MapControllers();

app.Run();
