import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-box">
      <h2>Welcome to DashBites</h2>
      <p>Log in seamlessly to access immediate gourmet tracking</p>
      
      <form (ngSubmit)="handleLogin()">
        <div class="field">
          <label>Email Address</label>
          <input type="email" [(ngModel)]="email" name="email" required placeholder="name@domain.com">
        </div>
        
        <div class="field">
          <label>Assign Persona Role</label>
          <select [(ngModel)]="role" name="role">
            <option value="customer">Regular Customer Profile</option>
            <option value="admin">System Operations Admin</option>
          </select>
        </div>
        
        <button type="submit" class="auth-submit">Authenticate Profile</button>
      </form>
    </div>
  `,
  styles: [`
    .auth-box { max-width: 400px; margin: 4rem auto; padding: 2.5rem; background: white; border-radius: 12px; box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1); text-align: center; }
    h2 { margin-bottom: 0.5rem; color: #1e293b; }
    p { color: #64748b; font-size: 0.9rem; margin-bottom: 2rem; }
    .field { text-align: left; margin-bottom: 1.25rem; }
    label { display: block; font-size: 0.85rem; font-weight: 600; color: #475569; margin-bottom: 0.4rem; }
    input, select { width: 100%; padding: 0.75rem; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box; }
    .auth-submit { width: 100%; background: #f97316; color: white; font-weight: bold; padding: 0.8rem; border: none; border-radius: 6px; margin-top: 1rem; cursor: pointer; }
    .auth-submit:hover { background: #ea580c; }
  `]
})
export class AuthComponent {
  email = 'customer@dashbites.com';
  role: 'customer' | 'admin' = 'customer';
  private authService = inject(AuthService);

  handleLogin() {
    if (this.email) {
      this.authService.login(this.email, this.role);
    }
  }
}