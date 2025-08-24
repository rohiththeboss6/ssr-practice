import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AsyncPipe, NgIf } from '@angular/common';
import { ProductsService, Product } from '../../core/services/products.service';
import { map, switchMap } from 'rxjs';
import { setSeo } from '../../core/utils/seo.util';
import { CartService } from '../../core/services/cart.service';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-product-detail',
  imports: [AsyncPipe, NgIf],
  template: `
    <section class="card" *ngIf="product$ | async as p">
      <h1 style="margin-top:0;">{{ p.name }}</h1>
      <p>{{ p.description }}</p>
      <p><strong>Price:</strong> ₹{{ p.price }}</p>
      <button class="btn" (click)="add(p)">Add to Cart</button>
    </section>
  `
})
export class ProductDetailComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private route = inject(ActivatedRoute);
  private ps = inject(ProductsService);
  private cart = inject(CartService);
  product$ = this.route.paramMap.pipe(
    map(params => Number(params.get('id'))),
    switchMap(id => this.ps.get(id))
  );
  ngOnInit() {
    setSeo('Product • SSR-Practice', 'test product description', this.titleService, this.metaService);
  }
  add(p: Product) {
    this.cart.add(p);
  }
}
