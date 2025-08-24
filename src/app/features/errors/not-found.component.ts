import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-not-found',
  template: `
    <section class="card">
      <h1>404 — Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </section>
  `
})
export class NotFoundComponent {}
