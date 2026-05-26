using Microsoft.AspNetCore.SignalR;
using System.Threading.Tasks;

namespace FoodDeliverySystem.Services.TrackingService.Hubs
{
    public record DriverLocationUpdate(string DriverId, string OrderId, double Latitude, double Longitude);

    public interface ITrackingClient
    {
        Task ReceiveLocationUpdate(DriverLocationUpdate update);
    }

    public class DeliveryTrackingHub : Hub<ITrackingClient>
    {
        public async Task JoinOrderTrackingGroup(string orderId)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, $"Order_{orderId}");
        }

        public async Task LeaveOrderTrackingGroup(string orderId)
        {
            await Groups.RemoveFromGroupAsync(Context.ConnectionId, $"Order_{orderId}");
        }

        // Triggered by the background Worker / Driver App ingestion system
        public async Task UpdateDriverLocation(DriverLocationUpdate update)
        {
            await Clients.Group($"Order_{update.OrderId}").ReceiveLocationUpdate(update);
        }
    }
}