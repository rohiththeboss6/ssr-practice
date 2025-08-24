import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-checkout',
  imports: [ReactiveFormsModule],
  template: `
    <form class="card" [formGroup]="form" (ngSubmit)="place()">
      <h1>Checkout</h1>
      <div class="form-row">
        <div>
          <label>Name</label>
          <input formControlName="name" required />
        </div>
        <div>
          <label>Email</label>
          <input formControlName="email" type="email" required />
        </div>
      </div>
      <div class="form-row">
        <div>
          <label>Address</label>
          <input formControlName="address" />
        </div>
        <div>
          <label>City</label>
          <input formControlName="city" />
        </div>
      </div>
      <button class="btn" type="submit" [disabled]="form.invalid">Place Order</button>
    </form>
  `
})
export class CheckoutComponent {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private router = inject(Router);

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    address: [''],
    city: ['']
  });

  place() {
    if (this.form.invalid) return;
    this.http.post('/api/checkout', this.form.value).subscribe((res: any) => {
      alert('Order placed! ID: ' + res.orderId);
      this.router.navigateByUrl('/');
    });
  }
}
