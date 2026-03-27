import { Injectable } from '@angular/core';
import { RegularUser } from '../models/user-model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private users: RegularUser[] = [
    new RegularUser('admin', '123456', 'admin@gmail.com')
  ];

  getUsers() {
    return this.users;
  }

  addUser(user: RegularUser) {
    this.users.push(user);
  }

  deleteUser(index: number) {
    this.users.splice(index, 1);
  }

  updateUser(index: number, user: RegularUser) {
    this.users[index] = user;
  }

  searchUser(keyword: string) {
    if (!keyword) return this.users;

    return this.users.filter(user =>
      user.username.toLowerCase().includes(keyword.toLowerCase())
    );
  }
}