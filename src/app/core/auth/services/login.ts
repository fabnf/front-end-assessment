import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { UserStore } from '../store/store';
import { User } from '../models/user';

@Injectable({ providedIn: 'root' })
export class LoginService {
  private http = inject(HttpClient);
  private store = inject(UserStore);

  // Call this to login
  async login(username: string, password: string): Promise<boolean> {
    try {
      const user = await firstValueFrom(
        this.http.post<User>('/api/login', { username, password }),
      );

      if (user && user.id) {
        this.store.setUser(user); // Update store
        return true;
      }

      return false;
    } catch (err) {
      console.error('Login failed', err);
      return false;
    }
  }
}
