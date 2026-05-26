import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models/app.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Reactive Global User State
  currentUser = signal<User | null>(JSON.parse(localStorage.getItem('user') || 'null'));
  
  // Computed states
  isAuthenticated = computed(() => !!this.currentUser());
  isAdmin = computed(() => this.currentUser()?.role === 'admin');

  constructor(private router: Router) {}

  login(email: string, role: 'customer' | 'admin'): boolean {
    const mockUser: User = {
      id: role === 'admin' ? 'ADM99' : 'USR01',
      name: role === 'admin' ? 'Alex Admin' : 'John Doe',
      email: email,
      role: role,
      token: 'mock-jwt-token-xyz'
    };
    
    localStorage.setItem('user', JSON.stringify(mockUser));
    this.currentUser.set(mockUser);
    
    if (role === 'admin') {
      this.router.navigate(['/admin']);
    } else {
      this.router.navigate(['/restaurants']);
    }
    return true;
  }

  logout() {
    localStorage.removeItem('user');
    this.currentUser.set(null);
    this.router.navigate(['/auth']);
  }
}