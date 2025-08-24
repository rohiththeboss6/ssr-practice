import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Product } from './products.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private http = inject(HttpClient);
  items = signal<Product[]>([]);

  load() {
    this.http.get<Product[]>('/api/cart').subscribe(items => this.items.set(items));
  }

  add(item: Product) {
    this.http.post<Product[]>('/api/cart', item).subscribe(items => this.items.set(items));
  }

  clear() {
    this.items.set([]);
    localStorage.removeItem('ngpro_cart');
  }
}
