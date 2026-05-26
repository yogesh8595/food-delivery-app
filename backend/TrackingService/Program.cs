using Microsoft.AspNetCore.SignalR;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSignalR();
builder.Services.AddCors(options => options.AddPolicy("CorsPolicy", b => b.WithOrigins("http://localhost:4200").AllowAnyMethod().AllowAnyHeader().AllowCredentials()));

var app = builder.Build();
app.UseCors("CorsPolicy");

// Map our real-time streaming endpoint pipeline hub routing
app.MapHub<LiveTrackingHub>("/hubs/delivery-tracking");

// Test route to allow manual vehicle coordinate updates
app.MapPost("/api/dispatch/move", async (string orderId, double lat, double lng, IHubContext<LiveTrackingHub> context) => {
    await context.Clients.Group($"Order_{orderId}").SendAsync("ReceiveLocationUpdate", new { Latitude = lat, Longitude = lng });
    return Results.Ok();
});

app.Run("http://localhost:5003");

public class LiveTrackingHub : Hub
{
    public async Task JoinOrderTrackingGroup(string orderId) => await Groups.AddToGroupAsync(Context.ConnectionId, $"Order_{orderId}");
    public async Task LeaveOrderTrackingGroup(string orderId) => await Groups.RemoveFromGroupAsync(Context.ConnectionId, $"Order_{orderId}");
}