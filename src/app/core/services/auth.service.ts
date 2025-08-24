import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  token = signal<string | null>(null);
  user = signal<any>(null);

  login(email: string, password: string) {
    this.http.post<any>('/api/login', { email, password }).subscribe(res => {
      this.token.set(res.token);
      this.user.set(res.user);
      document.cookie = 'auth=1; path=/'; // helpful later for SSR experiments
    });
  }

  loadProfile() {
    this.http.get('/api/profile').subscribe(user => this.user.set(user));
  }

  logout() {
    this.token.set(null);
    this.user.set(null);
    document.cookie = 'auth=; Max-Age=0; path=/';
  }
}
