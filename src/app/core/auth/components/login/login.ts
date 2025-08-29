import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { LoginService } from '../../services/login';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class LoginComponent {
  username = '';
  password = '';
  showPassword = signal(false);

  private loginService = inject(LoginService);
  private router = inject(Router); // or inject actual UserStore

  togglePassword() {
    this.showPassword.set(!this.showPassword());
  }

  async login() {
    if (!this.username || !this.password) return;

    const success = await this.loginService.login(this.username, this.password);

    if (success) {
      console.log('Login successful');
      this.router.navigate(['/playlists']); // redirect to playlists
    } else {
      console.error('Invalid credentials');
      alert('something went wrong'); // replace with better error handling
    }
  }
}
