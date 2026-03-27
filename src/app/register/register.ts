import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router'; // ✅ ADD

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule], // ✅ ADD
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class RegisterComponent {
  user = { name: '', email: '', password: '' };

  register() {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(this.user);
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registered Successfully');
  }
}
