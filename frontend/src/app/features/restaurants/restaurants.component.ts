import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RestaurantService } from '../../core/services/restaurant.service';
import { CartService } from '../../core/services/cart.service';
import { Restaurant, MenuItem } from '../../core/models/app.models';

@Component({
  selector: 'app-restaurants',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-grid" *ngIf="!selectedRestaurant()">
      <h1 class="span-all">Popular Venues Near You</h1>
      
      <div class="restaurant-card" *ngFor="let rest of restaurantService.restaurantsSignal()" (click)="selectVenue(rest)">
        <img [src]="rest.image" alt="Restaurant Image" class="hero-img">
        <div class="card-details">
          <div class="card-header">
            <h3>{{ rest.name }}</h3>
            <span class="rating">⭐ {{ rest.rating }}</span>
          </div>
          <p class="cuisine">{{ rest.cuisine }}</p>
          <div class="meta-footer">
            <span>⏱️ {{ rest.deliveryTime }} mins</span>
          <span>🛵 \${{ rest.deliveryFee }} delivery</span>
          </div>
        </div>
      </div>
    </div>

    <div *ngIf="selectedRestaurant()" class="menu-view">
      <button class="back-btn" (click)="selectedRestaurant.set(null)">← Back to Grid</button>
      <div class="menu-banner">
        <h2>{{ selectedRestaurant()?.name }} Menu Catalog</h2>
        <p>{{ selectedRestaurant()?.cuisine }}</p>
      </div>

      <div class="menu-list">
        <div class="menu-item-row" *ngFor="let dish of selectedRestaurant()?.menu">
          <div class="dish-info">
            <h4>{{ dish.name }}</h4>
            <p>{{ dish.description }}</p>
            <span class="price">\${{ dish.price }}</span>
          </div>
          <button class="add-cart-btn" (click)="addItemToCart(dish)">Add to Order</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; }
    .span-all { grid-column: 1 / -1; font-size: 1.75rem; color: #1e293b; }
    .restaurant-card { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); cursor: pointer; transition: transform 0.2s; }
    .restaurant-card:hover { transform: translateY(-4px); }
    .hero-img { width: 100%; height: 180px; object-fit: cover; }
    .card-details { padding: 1.25rem; }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
    .card-header h3 { margin: 0; font-size: 1.2rem; }
    .rating { background: #fef08a; padding: 2px 6px; border-radius: 6px; font-weight: bold; font-size: 0.85rem; }
    .cuisine { font-size: 0.85rem; color: #64748b; margin-bottom: 1rem; }
    .meta-footer { display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; color: #475569; }
    
    .back-btn { background: #475569; color: white; border: none; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer; margin-bottom: 1.5rem; }
    .menu-banner { background: #fff; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .menu-item-row { display: flex; justify-content: space-between; align-items: center; background: white; padding: 1.2rem; border-radius: 8px; margin-bottom: 1rem; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
    .dish-info h4 { margin: 0 0 0.25rem 0; font-size: 1.1rem; }
    .dish-info p { margin: 0 0 0.5rem 0; font-size: 0.85rem; color: #64748b; }
    .price { font-weight: bold; color: #f97316; }
    .add-cart-btn { background: #f97316; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 6px; cursor: pointer; font-weight: 600; }
    .add-cart-btn:hover { background: #ea580c; }
  `]
})
export class RestaurantsComponent {
  restaurantService = inject(RestaurantService);
  private cartService = inject(CartService);

  selectedRestaurant = signal<Restaurant | null>(null);

  selectVenue(rest: Restaurant) {
    this.selectedRestaurant.set(rest);
  }

  addItemToCart(dish: MenuItem) {
    const venue = this.selectedRestaurant();
    if (venue) {
      this.cartService.addToCart(dish, venue.id);
    }
  }
}