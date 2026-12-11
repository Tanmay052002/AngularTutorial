import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators, ValidationErrors, FormArray, } from '@angular/forms';
import { validate, ValidationError } from '@angular/forms/signals';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {
  fb = inject(FormBuilder);
  registerForm!: FormGroup
  ngOnInit(): void {
    this.registerForm = this.fb.group({
      username: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6), Register.hasExclamationMark]),
      cnfPassword: new FormControl('', [Validators.required, Register.passwordMatchValidator]),
      hobbies: this.fb.array([new FormControl('', [Validators.required])])
    });
  }

  get username() {
    return this.registerForm.get("username") as FormControl;
  }
  get password() {
    return this.registerForm.get("password") as FormControl;
  }
  get cnfPassword() {
    return this.registerForm.get("cnfPassword") as FormControl;
  }

  get hobbies() {
    return this.registerForm.get("hobbies") as FormArray;
  }

  addHobby() {
    this.hobbies.push(new FormControl('', Validators.required));
  }

  removeHobby(index: number) {
    this.hobbies.removeAt(index);
  }

  submitForm() {
    console.log(this.registerForm.value);
  }

  static hasExclamationMark(control: AbstractControl): ValidationErrors | null {
    const exclamationAvailable = control.value.indexOf("!") >= 0;
    return exclamationAvailable ? null : { exclamation: true }
  }

  static passwordMatchValidator(control: AbstractControl): ValidationErrors | null {

    const password = control.get('password')?.value;
    const cnfPassword = control.get('cnfPassword')?.value;

    return password === cnfPassword
      ? null
      : { passwordMismatch: true };
  }

  shouldExit() {
    return confirm("Are you sure to exit from here?")
  }
}
