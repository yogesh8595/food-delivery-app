import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RestaurantService } from '../../core/services/restaurant.service';
import { Restaurant } from '../../core/models/app.models';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-wrapper">
      <h1>Operational Intelligence Terminal</h1>

      <div class="metrics-strip">
        <div class="metric-card"><h5>Gross Ecosystem Volume</h5><p>$14,832.50</p></div>
        <div class="metric-card"><h5>Active Logged Courier Fleets</h5><p>18 Active</p></div>
        <div class="metric-card"><h5>System Latency Engine</h5><p>Healthy (42ms)</p></div>
      </div>

      <div class="control-grid">
        <div class="admin-panel">
          <h3>Provision New Franchise Venue</h3>
          <form (ngSubmit)="submitNewFranchise()">
            <div class="row">
              <label>Name</label>
              <input type="text" [(ngModel)]="formModel.name" name="name" required>
            </div>
            <div class="row">
              <label>Cuisine Tags</label>
              <input type="text" [(ngModel)]="formModel.cuisine" name="cuisine" placeholder="e.g. Mexican, Tacos">
            </div>
            <div class="row">
              <label>Delivery Fee ($)</label>
              <input type="number" [(ngModel)]="formModel.deliveryFee" name="deliveryFee">
            </div>
            <button type="submit" class="commit-btn">Commit to Global Register</button>
          </form>
        </div>

        <div class="admin-panel">
          <h3>Active Fleet Pipeline Logs</h3>
          <div class="log-row" *ngFor="let rest of restaurantService.restaurantsSignal()">
            <span>🛡️ Operational Node: <strong>{{ rest.name }}</strong></span>
            <span class="pill">Cuisine count: 1</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-wrapper { max-width: 1200px; margin: 0 auto; }
    .metrics-strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-bottom: 2.5rem; }
    .metric-card { background: #1e293b; color: white; padding: 1.5rem; border-radius: 8px; }
    .metric-card h5 { margin: 0 0 0.5rem 0; color: #94a3b8; font-size: 0.85rem; text-transform: uppercase; }
    .metric-card p { margin: 0; font-size: 1.75rem; font-weight: bold; color: #34d399; }
    
    .control-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; }
    .admin-panel { background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
    .admin-panel h3 { margin-top: 0; margin-bottom: 1.5rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.5rem; }
    .row { margin-bottom: 1rem; }
    .row label { display: block; font-size: 0.85rem; font-weight: bold; margin-bottom: 0.35rem; }
    .row input { width: 100%; padding: 0.6rem; border: 1px solid #cbd5e1; border-radius: 4px; box-sizing: border-box; }
    
    .commit-btn { width: 100%; background: #4f46e5; color: white; border: none; padding: 0.75rem; border-radius: 4px; font-weight: bold; cursor: pointer; }
    .commit-btn:hover { background: #4338ca; }
    .log-row { display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #f1f5f9; font-size: 0.9rem; }
    .pill { background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-size: 0.75rem; }
  `]
})
export class AdminComponent {
  restaurantService = inject(RestaurantService);

  formModel = {
    name: '',
    cuisine: '',
    deliveryFee: 2.99
  };

  submitNewFranchise() {
    if (!this.formModel.name) return;

    const newVenue: Restaurant = {
      id: 'r-' + Math.floor(Math.random() * 100),
      name: this.formModel.name,
      cuisine: this.formModel.cuisine || 'Assorted Delicacies',
      rating: 5.0,
      deliveryTime: 30,
      deliveryFee: this.formModel.deliveryFee,
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500',
      menu: [
        { id: 'm-new', name: 'House Special Combo Platter', description: 'The chef special creation selection mix', price: 19.99, image: '', category: 'Entree', isAvailable: true }
      ]
    };

    this.restaurantService.addRestaurant(newVenue);
    
    // Reset Form
    this.formModel.name = '';
    this.formModel.cuisine = '';
  }
}