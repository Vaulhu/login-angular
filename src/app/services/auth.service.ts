import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router);

  // null = no logueado
  currentUser = signal<string | null>(null);

  login(username: string) {
    this.currentUser.set(username);
    this.router.navigate(['/dashboard']);
  }

  logout() {
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn() {
    return this.currentUser() !== null;
  }
}