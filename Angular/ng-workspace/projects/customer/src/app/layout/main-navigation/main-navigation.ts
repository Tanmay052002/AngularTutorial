import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../components/auth/auth-service';

@Component({
  selector: 'app-main-navigation',
  imports: [RouterLink],
  templateUrl: './main-navigation.html',
  styleUrl: './main-navigation.css',
})
export class MainNavigation {
  authService = inject(AuthService)
}
