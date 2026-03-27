import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface User {
  username: string;
  password: string;
  email: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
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
    const foundUser = this.users.find(
      user =>
        user.username === this.loginUsername &&
        user.password === this.loginPassword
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
    if (this.username && this.password && this.email) {
      this.users.push({
        username: this.username,
        password: this.password,
        email: this.email
      });

      this.message = 'User registered successfully ✅';

      this.username = '';
      this.password = '';
      this.email = '';
    }
  }

  logout() {
    this.isLoggedIn = false;
    this.loginUsername = '';
    this.loginPassword = '';
    this.currentUser = '';
    this.message = 'Logged out successfully';
  }

}