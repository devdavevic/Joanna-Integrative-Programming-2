import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  username: string = '';
  password: string = '';
  message: string = '';

  login() {
    if (this.username === 'admin' && this.password === '1234') {
      this.message = 'Login Successful ✅';
    } else {
      this.message = 'Invalid Credentials ❌';
    }
  }
}
