using Microsoft.EntityFrameworkCore;
using FoodDeliverySystem.Services.OrderService.Application.Interfaces;
using FoodDeliverySystem.Services.OrderService.Infrastructure.Persistence;
using FoodDeliverySystem.Services.OrderService.Application.Orders.Commands;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();

// Connect the AppDbContext interface to the infrastructure implementation layer
builder.Services.AddDbContext<ApplicationDbContext>(options => options.UseInMemoryDatabase("CleanArchDb"));
builder.Services.AddScoped<IApplicationDbContext>(provider => provider.GetRequiredService<ApplicationDbContext>());

// Register MediatR handlers out of the Application assembly project layer
builder.Services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(typeof(CreateOrderCommand).Assembly));
builder.Services.AddCors(options => options.AddPolicy("CorsPolicy", b => b.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader()));

var app = builder.Build();
app.UseCors("CorsPolicy");
app.MapControllers();
app.Run("http://localhost:5002");