import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { email, form, required, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-heavy',
  imports: [FormField, FormsModule, CommonModule],
  templateUrl: './heavy.html',
  styleUrl: './heavy.css',
})
export class Heavy implements OnInit {

  loginModel = signal({ email: "", password: "" })

  loginForm = form(this.loginModel, (path) => {
    required(path.email, { message: "Email is Mandatory" }),
      email(path.email, { message: "Email Format Needed" })
    required(path.password, { message: "Password is Mandatory" })

  });

  onSubmit() {
    console.log(this.loginForm().value())
  }

  ngOnInit(): void {

    this.loginForm

    // const end = Date.now() + 5000;
    // while (end >= Date.now()) { }
  }

}
