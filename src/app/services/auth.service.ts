import { Injectable, signal } from '@angular/core';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'clinician';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedIn$ = signal(this.checkStoredAuth());
  private currentUser$ = signal<User | null>(this.getStoredUser());

  getIsLoggedIn() {
    return this.isLoggedIn$.asReadonly();
  }

  getCurrentUser() {
    return this.currentUser$.asReadonly();
  }

  login(email: string, password: string, role: 'admin' | 'clinician'): boolean {
    // Mock authentication - in real app, call backend API
    if (email && password) {
      const user: User = {
        id: `user_${Date.now()}`,
        name: email.split('@')[0],
        email,
        role
      };
      this.isLoggedIn$.set(true);
      this.currentUser$.set(user);
      localStorage.setItem('auth_user', JSON.stringify(user));
      localStorage.setItem('auth_token', `token_${Date.now()}`);
      return true;
    }
    return false;
  }

  logout(): void {
    this.isLoggedIn$.set(false);
    this.currentUser$.set(null);
    localStorage.removeItem('auth_user');
    localStorage.removeItem('auth_token');
  }

  private checkStoredAuth(): boolean {
    return !!localStorage.getItem('auth_token');
  }

  private getStoredUser(): User | null {
    const stored = localStorage.getItem('auth_user');
    return stored ? JSON.parse(stored) : null;
  }
}
