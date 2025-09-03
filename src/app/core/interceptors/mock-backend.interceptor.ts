import { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest, HttpResponse } from '@angular/common/http';
import { delay, of, throwError } from 'rxjs';

// Simple in-memory products and cart
const PRODUCTS = [
  { id: 1, name: 'Angular T-Shirt', price: 999, rating: 4.6, img: 'assets/images/shirt.png', description: 'Soft cotton tee with Angular logo.' },
  { id: 2, name: 'RxJS Mug', price: 399, rating: 4.8, img: 'assets/images/mug.png', description: 'Ceramic mug for reactive sips.' },
  { id: 3, name: 'TypeScript Stickers', price: 199, rating: 4.5, img: 'assets/images/stickers.png', description: 'TS stickers to decorate your rig.' },
  { id: 4, name: 'Ng Hoodie', price: 2499, rating: 4.7, img: 'assets/images/hoodie.png', description: 'Cozy hoodie for late-night builds.' },
  { id: 5, name: 'Node Cap', price: 799, rating: 4.2, img: 'assets/images/cap.png', description: 'Cap with a touch of runtime.' },
];

function ok<T>(body: T) {
  return of(new HttpResponse({ status: 200, body })).pipe(delay(200));
}

function notFound() {
  return throwError(() => ({ status: 404, message: 'Not found' }));
}

export const mockBackendInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const { url, method } = req;

  if (url.startsWith('/api')) {
    // Products list
    if (url === '/api/products' && method === 'GET') {
      return ok(PRODUCTS);
    }
    // Product detail
    if (url.startsWith('/api/products/') && method === 'GET') {
      const id = Number(url.split('/').pop());
      const product = PRODUCTS.find(p => p.id === id);
      return product ? ok(product) : notFound();
    }
    // Cart endpoints (fake echo)
    if (url === '/api/cart' && method === 'GET') {
      const cart = (typeof window !== 'undefined') ? JSON.parse(localStorage.getItem('ngpro_cart') || '[]') : [];
      return ok(cart);
    }
    if (url === '/api/cart' && method === 'POST') {
      const cart = (typeof window !== 'undefined') ? JSON.parse(localStorage.getItem('ngpro_cart') || '[]') : [];
      cart.push(req.body);
      if (typeof window !== 'undefined') {
        localStorage.setItem('ngpro_cart', JSON.stringify(cart));
      }
      return ok(cart);
    }
    if (url === '/api/checkout' && method === 'POST') {
      return ok({ success: true, orderId: Math.floor(Math.random() * 1_000_000) });
    }
    // Auth endpoints
    if (url === '/api/login' && method === 'POST') {
      return ok({ token: 'fake-jwt-token', user: { id: 1, name: 'Demo User' } });
    }
    if (url === '/api/profile' && method === 'GET') {
      return ok({ id: 1, name: 'Demo User', email: 'demo@ngpro.shop' });
    }
  }

  return next(req);
};
