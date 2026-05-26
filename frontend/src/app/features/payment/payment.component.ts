import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { Order } from '../../core/models/app.models';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="payment-modal">
      <h2>Secure Checkout Settlement Sandbox</h2>
      <p class="amount-callout">Authorized Charge Amount: <strong>\${{ cartService.totalAmount() | number:'1.2-2' }}</strong></p>

      <div class="form-mock">
        <label>Simulated Card Number</label>
        <input type="text" disabled value="•••• •••• •••• 4242">
      </div>

      <button [disabled]="isProcessing()" class="pay-btn" (click)="executeMockPayment()">
        {{ isProcessing() ? 'Authorizing Transactions...' : 'Confirm Sandbox Settlement' }}
      </button>
    </div>
  `,
  styles: [`
    .payment-modal { max-width: 500px; margin: 4rem auto; background: white; padding: 2.5rem; border-radius: 12px; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1); text-align: center; }
    .amount-callout { font-size: 1.2rem; background: #ecfdf5; color: #065f46; padding: 0.75rem; border-radius: 8px; margin: 1.5rem 0; }
    .form-mock { text-align: left; margin-bottom: 1.5rem; }
    .form-mock label { font-size: 0.8rem; font-weight: bold; color: #475569; display: block; margin-bottom: 0.5rem; }
    input { width: 100%; padding: 0.75rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; box-sizing: border-box; font-family: monospace; }
    .pay-btn { background: #3b82f6; width: 100%; color: white; font-weight: bold; border: none; padding: 0.8rem; border-radius: 6px; cursor: pointer; }
    .pay-btn:disabled { background: #94a3b8; }
  `]
})
export class PaymentComponent {
  cartService = inject(CartService);
  private router = inject(Router);
  isProcessing = signal(false);

  executeMockPayment() {
    this.isProcessing.set(true);
    
    // Simulate API Roundtrip delay 
    setTimeout(() => {
      const existingOrders: Order[] = JSON.parse(localStorage.getItem('orders') || '[]');
      
      const newOrder: Order = {
        id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
        restaurantName: 'The Chosen Food Venue',
        items: this.cartService.cartItems(),
        totalAmount: this.cartService.totalAmount(),
        status: 'Placed',
        date: new Date().toLocaleDateString(),
        deliveryAddress: '123 Framework Boulevard'
      };

      existingOrders.unshift(newOrder);
      localStorage.setItem('orders', JSON.stringify(existingOrders));
      
      this.cartService.clearCart();
      this.isProcessing.set(false);
      
      // Route immediately to live status tracking dashboard component
      this.router.navigate(['/tracking', newOrder.id]);
    }, 2000);
  }
}