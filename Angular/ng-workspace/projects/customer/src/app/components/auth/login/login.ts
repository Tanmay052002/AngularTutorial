import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { routes } from '../../../app.routes';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  router = inject(Router)
  authService = inject(AuthService);
  submitForm(loginForm: NgForm) {
    console.log(loginForm.value);
    // this.router.navigate(["/users"]);
    this.authService.onUserLogin(
      loginForm.value.email,
      loginForm.value.password,

    )
  }
}
