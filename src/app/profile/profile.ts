import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // ✅ ADD
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterModule], // ✅ ADD
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class ProfileComponent {
  user: any;

  constructor(private auth: AuthService) {
    this.user = this.auth.getUser();
  }

  logout() {
    localStorage.removeItem('currentUser');
    location.href = '/login';
  }
}
