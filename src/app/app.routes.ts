import { Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent), title: 'Home • SSR-Practice' },
  { path: 'products', loadComponent: () => import('./features/products/products.component').then(m => m.ProductsComponent), title: 'Products • SSR-Practice' },
  { path: 'product/:id', loadComponent: () => import('./features/products/product-detail.component').then(m => m.ProductDetailComponent) },
  { path: 'cart', loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent), title: 'Cart • SSR-Practice' },
  { path: 'checkout', loadComponent: () => import('./features/checkout/checkout.component').then(m => m.CheckoutComponent), title: 'Checkout • SSR-Practice' },
  { path: 'account', loadComponent: () => import('./features/account/account.component').then(m => m.AccountComponent), title: 'Account • SSR-Practice' },
  { path: 'admin', loadComponent: () => import('./features/admin/admin.component').then(m => m.AdminComponent), title: 'Admin • SSR-Practice' },
  { path: '500', loadComponent: () => import('./features/errors/server-error.component').then(m => m.ServerErrorComponent), title: 'Server Error • SSR-Practice' },
  { path: '**', loadComponent: () => import('./features/errors/not-found.component').then(m => m.NotFoundComponent), title: 'Not Found • SSR-Practice' },
];
