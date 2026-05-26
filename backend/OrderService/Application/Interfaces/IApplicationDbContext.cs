using FoodDeliverySystem.Services.OrderService.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

namespace FoodDeliverySystem.Services.OrderService.Application.Interfaces
{
    public interface IApplicationDbContext
    {
        DbSet<Order> Orders { get; }
        Task<int> SaveChangesAsync(CancellationToken cancellationToken);
    }
}