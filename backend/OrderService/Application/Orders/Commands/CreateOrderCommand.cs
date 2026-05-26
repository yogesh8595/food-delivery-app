using MediatR;
using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using FoodDeliverySystem.Services.OrderService.Domain.Entities;
using FoodDeliverySystem.Services.OrderService.Infrastructure.Persistence;

namespace FoodDeliverySystem.Services.OrderService.Application.Orders.Commands
{
    public record OrderItemInput(string ItemName, int Quantity, decimal UnitPrice);
    public record CreateOrderCommand(string CustomerId, Guid RestaurantId, List<OrderItemInput> Items) : IRequest<Guid>;

    public class CreateOrderCommandHandler : IRequestHandler<CreateOrderCommand, Guid>
    {
        private readonly ApplicationDbContext _context;

        public CreateOrderCommandHandler(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<Guid> Handle(CreateOrderCommand request, CancellationToken cancellationToken)
        {
            var order = new Order
            {
                CustomerId = request.CustomerId,
                RestaurantId = request.RestaurantId,
                Status = OrderStatus.Pending,
                CreatedAt = DateTime.UtcNow
            };

            decimal total = 0;
            foreach (var item in request.Items)
            {
                order.Items.Add(new OrderItem
                {
                    ItemName = item.ItemName,
                    Quantity = item.Quantity,
                    UnitPrice = item.UnitPrice
                });
                total += item.UnitPrice * item.Quantity;
            }
            order.TotalAmount = total;

            // Manual Transaction Control Block
            using var transaction = await _context.Database.BeginTransactionAsync(cancellationToken);
            try
            {
                _context.Orders.Add(order);
                await _context.SaveChangesAsync(cancellationToken);
                await transaction.CommitAsync(cancellationToken);

                // Distributed Saga Hook triggers here asynchronously to process payment validation
                return order.Id;
            }
            catch (Exception)
            {
                await transaction.RollbackAsync(cancellationToken);
                throw;
            }
        }
    }
}