import { Component } from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';

import { IUserModel, RegularUser } from './user/models/user-model';
import { UserService } from './user/services/user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  constructor(private userService: UserService) {
    this.users = this.userService.getUsers();
    this.filteredUsers = this.users;
  }

  users: IUserModel[] = [];
  filteredUsers: IUserModel[] = [];

  editIndex: number | null = null;

  searchText: string = '';

  message = '';
  isLoggedIn = false;
  showSignup = false;
  currentUser = '';

  signupForm = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
      Validators.maxLength(8)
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

  login() {
    this.loginForm.markAllAsTouched();

    const foundUser = this.users.find(
      user =>
        user.username === this.loginForm.value.loginUsername &&
        user.password === this.loginForm.value.loginPassword
    );

    if (foundUser) {
      this.isLoggedIn = true;
      this.currentUser = foundUser.username;
    } else {
      this.message = 'Invalid Credentials';
    }
  }
  
signup() {
  this.signupForm.markAllAsTouched();

  if (this.signupForm.invalid) {
    this.message = 'Please complete all fields correctly ❗';
    return;
  }

  const newUser = new RegularUser(
    this.signupForm.value.username!,
    this.signupForm.value.password!,
    this.signupForm.value.email!
  );

  if (this.editIndex === null) {
    this.userService.addUser(newUser);
    this.message = 'User added successfully ✅';
  } else {
    this.userService.updateUser(this.editIndex, newUser);
    this.editIndex = null;
    this.message = 'User updated successfully ✏️';
  }

  this.filteredUsers = this.userService.getUsers();
  this.signupForm.reset();
}

  deleteUser(index: number) {
    this.userService.deleteUser(index);
    this.filteredUsers = this.userService.getUsers();
  }

  editUser(index: number) {
    const user = this.users[index];

    this.signupForm.patchValue({
      username: user.username,
      password: user.password,
      email: user.email
    });

    this.editIndex = index;
  }

  searchUser() {
    this.filteredUsers = this.userService.searchUser(this.searchText);
  }

  logout() {
    this.isLoggedIn = false;
  }
}