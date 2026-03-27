import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  register(user: any) {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
  }

  login(email: string, password: string): boolean {
    let users = JSON.parse(localStorage.getItem('users') || '[]');

    let found = users.find((u: any) => u.email === email && u.password === password);

    if (found) {
      localStorage.setItem('currentUser', JSON.stringify(found));
      return true;
    }
    return false;
  }

  getUser() {
    return JSON.parse(localStorage.getItem('currentUser') || '{}');
  }
}
