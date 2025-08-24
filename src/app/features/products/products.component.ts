import { Component, OnInit, inject } from '@angular/core';
import { ProductsService } from '../../core/services/products.service';
import { AsyncPipe, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { setSeo } from '../../core/utils/seo.util';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-products',
  imports: [AsyncPipe, NgFor, RouterLink],
  template: `
    <section class="card">
      <h1>Products</h1>
      <p>SSR: pre-render this list and transfer state to avoid refetch.</p>
    </section>
    <div class="grid cols-3" style="margin-top:16px;">
      <article class="card" *ngFor="let p of products$ | async">
        <h3 style="margin:0 0 6px;">{{ p.name }}</h3>
        <p style="opacity:.85; margin: 0 0 8px;">₹{{ p.price }}</p>
        <a class="btn" [routerLink]="['/product', p.id]">Details</a>
      </article>
    </div>
  `
})
export class ProductsComponent implements OnInit {
  private ps = inject(ProductsService);
  products$ = this.ps.list();
  private titleService = inject(Title);
  private metaService = inject(Meta);
  ngOnInit() {
    setSeo('Products • SSR-Practice', 'All items in the demo catalog.', this.titleService, this.metaService);
  }
}
