import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  userName = '';
  password = '';
  error = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    if (!this.userName || !this.password) {
      this.error = 'Username and password are required';
      return;
    }

    this.loading = true;
    this.error = '';

    this.auth.login(this.userName, this.password).subscribe({
    next: (res) => {
      this.auth.storeToken(res.token);
      this.router.navigate(['/home']);
    },
    error: () => {
      this.error = 'Login failed. Please check your credentials.';
      this.loading = false;
    },
   complete: () => {
     this.loading = false;
   }
    });
  }
}
