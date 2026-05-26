import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cart-wrapper">
      <h2>Your Checkout Basket</h2>

      <div *ngIf="cartService.cartItems().length === 0" class="empty-state">
        <p>Your basket is currently empty. Head to our restaurant discovery list to add choices!</p>
      </div>

      <div *ngIf="cartService.cartItems().length > 0" class="cart-layout">
        <div class="items-panel">
          <div class="cart-item" *ngFor="let item of cartService.cartItems()">
            <div>
              <h4>{{ item.menuItem.name }}</h4>
              <span class="cost-indicator">\${{ item.menuItem.price }} x {{ item.quantity }}</span>
            </div>
            <div class="counter-actions">
              <button (click)="cartService.updateQuantity(item.menuItem.id, -1)">-</button>
              <span class="qty">{{ item.quantity }}</span>
              <button (click)="cartService.updateQuantity(item.menuItem.id, 1)">+</button>
            </div>
          </div>
        </div>

        <div class="summary-card">
          <h3>Order Statement</h3>
          <div class="receipt-row"><span>Basket Subtotal</span> <span>\${{ cartService.subtotal() | number:'1.2-2' }}</span></div>
          <div class="receipt-row"><span>Logistics Delivery Fee</span> <span>\${{ cartService.deliveryFee() | number:'1.2-2' }}</span></div>
          <hr>
          <div class="receipt-row total"><span>Total Gross Cost</span> <span>\${{ cartService.totalAmount() | number:'1.2-2' }}</span></div>
          
          <button class="checkout-btn" (click)="proceedToPayment()">Proceed to Mock Gateway</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cart-wrapper { max-width: 1000px; margin: 0 auto; }
    .empty-state { text-align: center; padding: 4rem; background: #fff; border-radius: 12px; color: #64748b; }
    .cart-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 2rem; margin-top: 2rem; }
    .items-panel { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .cart-item { display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; border-bottom: 1px solid #f1f5f9; }
    .cart-item h4 { margin: 0; font-size: 1.05rem; }
    .cost-indicator { font-size: 0.85rem; color: #64748b; }
    .counter-actions { display: flex; align-items: center; gap: 0.75rem; }
    .counter-actions button { background: #e2e8f0; border: none; width: 28px; height: 28px; border-radius: 50%; font-weight: bold; cursor: pointer; }
    .qty { font-weight: bold; min-width: 20px; text-align: center; }
    
    .summary-card { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); height: max-content; }
    .receipt-row { display: flex; justify-content: space-between; margin-bottom: 0.75rem; font-size: 0.95rem; color: #475569; }
    .total { font-weight: bold; font-size: 1.2rem; color: #1e293b; margin-top: 1rem; }
    .checkout-btn { width: 100%; margin-top: 1.5rem; background: #10b981; color: white; font-weight: bold; border: none; padding: 0.8rem; border-radius: 6px; cursor: pointer; text-align: center; }
    .checkout-btn:hover { background: #059669; }
  `]
})
export class CartComponent {
  cartService = inject(CartService);
  private router = inject(Router);

  proceedToPayment() {
    this.router.navigate(['/payment']);
  }
}