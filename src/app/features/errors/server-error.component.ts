import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-server-error',
  template: `
    <section class="card">
      <h1>500 — Server Error</h1>
      <p>Something went wrong. Try again later.</p>
    </section>
  `
})
export class ServerErrorComponent {}
