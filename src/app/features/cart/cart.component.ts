import { Component, OnInit, inject } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { NgForOf, NgIf } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-cart',
  imports: [NgForOf, NgIf],
  template: `
    <section class="card">
      <h1>Cart</h1>
      <button class="btn" (click)="reload()">Reload</button>
      <button class="btn" style="margin-left:8px;" (click)="clear()">Clear</button>
      <div *ngIf="items().length === 0" style="margin-top:8px;">Your cart is empty.</div>
      <ul>
        <li *ngFor="let i of items()" style="margin: 8px 0;">{{ i.name }} — ₹{{ i.price }}</li>
      </ul>
    </section>
  `
})
export class CartComponent implements OnInit {
  private cart = inject(CartService);
  items = this.cart.items;
  ngOnInit() { this.cart.load(); }
  reload() { this.cart.load(); }
  clear() { this.cart.clear(); }
}
