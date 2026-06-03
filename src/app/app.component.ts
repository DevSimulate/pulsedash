import { Component } from '@angular/core';
import { DashboardService } from './services/dashboard.service';
import { User } from './models/models';

@Component({
  selector: 'app-root',
  template: `
    <header class="topbar">
      <strong>PulseDash</strong> · Helios Analytics
      <span class="who" *ngIf="selected">Viewing: {{ selected.name }}</span>
    </header>
    <main>
      <app-dashboard></app-dashboard>
      <div class="grid">
        <app-user-list></app-user-list>
        <app-alerts></app-alerts>
      </div>
      <app-user-form></app-user-form>
    </main>
  `,
})
export class AppComponent {
  selected: User | null = null;

  constructor(private dashboard: DashboardService) {
    this.dashboard.selectedUser$.subscribe(u => (this.selected = u));
  }
}
