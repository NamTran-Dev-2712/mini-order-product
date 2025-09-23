
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// setup swagger
builder.Services.AddSwagger();

// setup cors
builder.Services.AddCorsPolicy(builder.Configuration);

// infrastructure services
builder.Services.AddInfrastructureServices(builder.Configuration);

builder.Services.AddControllers();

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

app.UseMiddleware<ExceptionMiddleware>();
app.MapControllers();

app.Run();
