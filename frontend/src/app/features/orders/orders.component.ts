import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Order } from '../../core/models/app.models';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="history-container">
      <h2>Your Historical Activity Summary</h2>

      <div *ngIf="orders().length === 0" class="empty-orders">
        <p>No transactions found on this account passport footprint.</p>
      </div>

      <div class="order-list" *ngIf="orders().length > 0">
        <div class="order-row-card" *ngFor="let order of orders()">
          <div class="main-meta">
            <h4>{{ order.restaurantName }}</h4>
            <span class="timestamp">{{ order.date }} • ID: {{ order.id }}</span>
            <div class="items-breakdown">
              <span *ngFor="let entry of order.items">{{ entry.quantity }}x {{ entry.menuItem.name }} </span>
            </div>
          </div>
          
          <div class="financial-status-block">
            <span class="price-lbl">\${{ order.totalAmount | number:'1.2-2' }}</span>
            <span class="status-pill" [attr.data-status]="order.status">{{ order.status }}</span>
            <button *ngIf="order.status !== 'Delivered'" [routerLink]="['/tracking', order.id]" class="track-btn">Track Live</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .history-container { max-width: 800px; margin: 0 auto; }
    .empty-orders { padding: 3rem; background: white; text-align: center; border-radius: 12px; color: #64748b; }
    .order-row-card { display: flex; justify-content: space-between; align-items: center; background: white; padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .main-meta h4 { margin: 0 0 0.25rem 0; font-size: 1.15rem; }
    .timestamp { font-size: 0.8rem; color: #94a3b8; display: block; margin-bottom: 0.5rem; }
    .items-breakdown { font-size: 0.85rem; color: #475569; }
    
    .financial-status-block { display: flex; flex-direction: column; align-items: flex-end; gap: 0.5rem; }
    .price-lbl { font-weight: bold; font-size: 1.1rem; color: #1e293b; }
    .status-pill { font-size: 0.75rem; font-weight: bold; padding: 4px 8px; border-radius: 12px; background: #e2e8f0; }
    .status-pill[data-status="Delivered"] { background: #d1fae5; color: #065f46; }
    .status-pill[data-status="Out for Delivery"] { background: #fef3c7; color: #92400e; }
    .status-pill[data-status="Preparing"] { background: #e0f2fe; color: #0369a1; }
    
    .track-btn { background: #f97316; color: white; border: none; padding: 4px 10px; border-radius: 4px; font-size: 0.8rem; font-weight: bold; cursor: pointer; margin-top: 4px;}
  `]
})
export class OrdersComponent implements OnInit {
  orders = signal<Order[]>([]);

  ngOnInit() {
    const data = localStorage.getItem('orders');
    if (data) {
      this.orders.set(JSON.parse(data));
    }
  }
}