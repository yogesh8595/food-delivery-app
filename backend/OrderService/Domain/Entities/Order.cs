using System;
using System.Collections.Generic;

namespace FoodDeliverySystem.Services.OrderService.Domain.Entities
{
    public enum OrderStatus { Pending, Paid, Dispatched }

    public class Order
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public Guid RestaurantId { get; set; }
        public string CustomerId { get; set; } = string.Empty;
        public decimal TotalAmount { get; set; }
        public OrderStatus Status { get; set; } = OrderStatus.Pending;
        public DateTime CreatedAt { get; set; }
        public List<OrderItem> Items { get; set; } = new();
    }
}