import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="logo" routerLink="/">🚀 DashBites</div>
      
      <div class="nav-links" *ngIf="authService.isAuthenticated()">
        <a routerLink="/restaurants" routerLinkActive="active">Restaurants</a>
        <a routerLink="/orders" routerLinkActive="active">My Orders</a>
        <a routerLink="/admin" *ngIf="authService.isAdmin()" routerLinkActive="active" class="admin-badge">Admin Panel</a>
        
        <div class="cart-container" routerLink="/cart">
          <span>🛒 Cart</span>
          <span class="badge" *ngIf="cartService.cartCount() > 0">{{ cartService.cartCount() }}</span>
        </div>
        
        <span class="user-greeting">Hi, {{ authService.currentUser()?.name }}</span>
        <button class="logout-btn" (click)="authService.logout()">Logout</button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar { display: flex; justify-content: space-between; align-items: center; padding: 1rem 5%; background: #1e293b; color: white; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); }
    .logo { font-size: 1.5rem; font-weight: bold; cursor: pointer; color: #f97316; }
    .nav-links { display: flex; align-items: center; gap: 1.5rem; }
    a { color: #cbd5e1; text-decoration: none; font-weight: 500; transition: color 0.2s; }
    a.active, a:hover { color: #f97316; }
    .cart-container { position: relative; cursor: pointer; display: flex; align-items: center; background: #334155; padding: 0.5rem 1rem; border-radius: 20px; }
    .badge { position: absolute; top: -8px; right: -8px; background: #ef4444; color: white; font-size: 0.75rem; padding: 2px 6px; border-radius: 9999px; }
    .admin-badge { border: 1px solid #e11d48; padding: 0.25rem 0.5rem; border-radius: 4px; color: #f43f5e; }
    .user-greeting { font-size: 0.9rem; color: #94a3b8; }
    .logout-btn { background: #ef4444; color: white; border: none; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer; font-weight: bold; }
    .logout-btn:hover { background: #dc2626; }
  `]
})
export class NavbarComponent {
  authService = inject(AuthService);
  cartService = inject(CartService);
}