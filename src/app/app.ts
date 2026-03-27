import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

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
  message: string = '';

  isLoggedIn: boolean = false;

  login() {
    if (this.username === 'admin' && this.password === '1234') {
      this.isLoggedIn = true;
      this.message = '';
    } else {
      this.message = 'Invalid Credentials ❌';
    }
  }

  logout() {
    this.isLoggedIn = false;
    this.username = '';
    this.password = '';
    this.message = 'Logged out successfully';
  }

}
