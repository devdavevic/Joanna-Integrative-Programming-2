import { Component } from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';

interface User {
  username: string;
  password: string;
  email: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  username: string = '';
  password: string = '';
  email: string = '';

  loginUsername: string = '';
  loginPassword: string = '';

  message: string = '';
  isLoggedIn: boolean = false;
  showSignup: boolean = false;

  currentUser: string = '';

  users: User[] = [
    {
      username: 'admin',
      password: '1234',
      email: 'admin@gmail.com'
    }
  ];

login() {
  this.loginForm.markAllAsTouched();

  if (this.loginForm.invalid) {
    this.message = 'Login fields required ❗';
    return;
  }

  const foundUser = this.users.find(
    user =>
      user.username === this.loginForm.value.loginUsername &&
      user.password === this.loginForm.value.loginPassword
  );

  if (foundUser) {
    this.isLoggedIn = true;
    this.currentUser = foundUser.username;
    this.message = '';
  } else {
    this.message = 'Invalid Credentials ❌';
  }
}

signup() {
  this.signupForm.markAllAsTouched();

  if (this.signupForm.invalid) {
    this.message = 'Please complete all fields correctly ❗';
    return;
  }

  const userExists = this.users.find(
    user => user.username === this.signupForm.value.username
  );

  if (userExists) {
    this.message = 'Username already exists ❌';
    return;
  }

  this.users.push({
    username: this.signupForm.value.username!,
    password: this.signupForm.value.password!,
    email: this.signupForm.value.email!
  });

  this.message = 'User registered successfully ✅';

  this.signupForm.reset();
}

  signupForm = new FormGroup({
  username: new FormControl('', Validators.required),
  password: new FormControl('', [
    Validators.required,
    Validators.minLength(6)
  ]),
  email: new FormControl('', [
    Validators.required,
    Validators.email
  ])
});

loginForm = new FormGroup({
  loginUsername: new FormControl('', Validators.required),
  loginPassword: new FormControl('', Validators.required)
});

  logout() {
    this.isLoggedIn = false;
    this.loginUsername = '';
    this.loginPassword = '';
    this.currentUser = '';
    this.message = 'Logged out successfully';
  }

}