import { Component, OnInit, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { JsonPipe } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-account',
  imports: [FormsModule, NgIf, JsonPipe],
  template: `
    <section class="card" *ngIf="!auth.token(); else profile">
      <h1>Login</h1>
      <label>Email</label>
      <input [(ngModel)]="email" type="email" />
      <label>Password</label>
      <input [(ngModel)]="password" type="password" />
      <button class="btn" (click)="login()">Login</button>
    </section>

    <ng-template #profile>
      <section class="card">
        <h1>Profile</h1>
        <button class="btn" (click)="load()">Load Profile</button>
        <pre>{{ auth.user() | json }}</pre>
        <button class="btn" (click)="logout()">Logout</button>
      </section>
    </ng-template>
  `
})
export class AccountComponent implements OnInit {
  auth = inject(AuthService);
  email = 'demo@ngpro.shop';
  password = 'demo';

  ngOnInit() {}

  login() { this.auth.login(this.email, this.password); }
  load() { this.auth.loadProfile(); }
  logout() { this.auth.logout(); }
}
