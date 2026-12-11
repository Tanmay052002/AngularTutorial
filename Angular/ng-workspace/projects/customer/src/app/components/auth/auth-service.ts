import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isLoggedIn = signal(false);
  private readonly router = inject(Router);

  onUserLogin(email: string, password: string) {
    if (email === 'test@test.com' && password === "test123") {
      this.isLoggedIn.set(true);
      this.router.navigate(['/users']);
    } else {
      this.isLoggedIn.set(false);
    }
  }

  isAuthenticated() {
    return this.isLoggedIn();
  }

  onUserLogout() {
    this.isLoggedIn.set(false);
    this.router.navigate(['/login']);
  }

  
}
