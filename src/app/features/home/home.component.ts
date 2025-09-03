import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductsService, Product } from '../../core/services/products.service';
import { NgForOf } from '@angular/common';
import { setSeo } from '../../core/utils/seo.util';
import { SmartImgDirective } from '../../shared/smart-img.directive';
import { CartService } from '../../core/services/cart.service';
import { Meta, Title } from '@angular/platform-browser';
import { RealMocksService } from '../../core/services/real-mocks.service';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [RouterLink, NgForOf, SmartImgDirective],
  template: `
  <section class="card">
    <h1>Welcome to SSR-Practice</h1>
    <p>Practice Angular SSR on a realistic storefront: SEO, hydration, caching, i18n, images, and more.</p>
  </section>

  <section style="margin-top:16px;">
    <h2>Featured</h2>
    <div class="grid cols-4">
      <article class="card" *ngFor="let p of homeProductsList()">
        <img [src]="p.img" smartImg alt="{{p.name}}" width="100%" height="180" style="object-fit:contain; border-radius: 12px;" />
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top: 10px;">
          <div>
            <h3 style="margin: 0;">{{ p.name }}</h3>
            <div class="badge">₹{{ p.price }}</div>
          </div>
          <a class="btn" [routerLink]="['/product', p.id]">View</a>
        </div>
        <button class="btn" style="margin-top:10px;" (click)="add(p)">Add to Cart</button>
      </article>
    </div>
  </section>
  `
})
export class HomeComponent implements OnInit {
  private ps = inject(ProductsService);
  private realMockService = inject(RealMocksService);
  private cart = inject(CartService);
  private titleService = inject(Title);
  private metaService = inject(Meta);
  readonly homeProductsList = signal<Product[]>([]);

  ngOnInit() {
    setSeo('Home • SSR-Practice', 'SSR practice storefront built with Angular.', this.titleService, this.metaService);
    this.getProducts();
    this.getPost();
    this.getTodos();
    this.addPost();
  }

  getProducts() {
    return this.ps.list().subscribe((respProducts: Product[]) => {
      this.homeProductsList.set(respProducts);
    });
  }

  add(p: Product) {
    this.cart.add(p);
  }

  //below all methods are used to test the cache behaviour in ssr
  getPost() {
    this.realMockService.getPost().subscribe((resp) => {
      console.log('Post fetched:', resp);
    });
  }

  addPost() {
    const post = {
      title: 'foo',
      body: 'bar',
      userId: 1,
    }
    this.realMockService.addPost(post).subscribe((resp) => {
      console.log('Post added:', resp);
    });
  }

  getTodos() {
    this.realMockService.getTodos().subscribe((resp) => {
      console.log('Todos fetched:', resp);
    });
  }

  addTodo() {
    this.realMockService.addTodo().subscribe((resp) => {
      console.log('Todo added:', resp);
    });
  }

}
