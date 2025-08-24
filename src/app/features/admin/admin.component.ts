import { Component, OnInit } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-admin',
  template: `
    <section class="card">
      <h1>Admin Dashboard</h1>
      <p>Heavy charts/visualizations can be deferred here. Great for practicing defer loading & critical CSS.</p>
    </section>
  `
})
export class AdminComponent implements OnInit {
  ngOnInit() {}
}
