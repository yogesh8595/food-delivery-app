import { Injectable, signal, computed } from '@angular/core';
import { CartItem, MenuItem } from '../models/app.models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItemsSignal = signal<CartItem[]>([]);

  // Public exposed Read-Only Signals
  cartItems = this.cartItemsSignal.asReadonly();
  
  cartCount = computed(() => this.cartItemsSignal().reduce((acc, item) => acc + item.quantity, 0));
  
  subtotal = computed(() => this.cartItemsSignal().reduce((acc, item) => acc + (item.menuItem.price * item.quantity), 0));
  
  deliveryFee = computed(() => this.subtotal() > 0 ? 5.99 : 0);
  
  totalAmount = computed(() => this.subtotal() + this.deliveryFee());

  addToCart(item: MenuItem, restaurantId: string) {
    const currentItems = this.cartItemsSignal();
    const existingIndex = currentItems.findIndex(i => i.menuItem.id === item.id);

    if (existingIndex > -1) {
      const updatedItems = [...currentItems];
      updatedItems[existingIndex].quantity += 1;
      this.cartItemsSignal.set(updatedItems);
    } else {
      this.cartItemsSignal.set([...currentItems, { menuItem: item, quantity: 1, restaurantId }]);
    }
  }

  updateQuantity(itemId: string, delta: number) {
    const updated = this.cartItemsSignal().map(item => {
      if (item.menuItem.id === itemId) {
        return { ...item, quantity: item.quantity + delta };
      }
      return item;
    }).filter(item => item.quantity > 0);
    
    this.cartItemsSignal.set(updated);
  }

  clearCart() {
    this.cartItemsSignal.set([]);
  }
}