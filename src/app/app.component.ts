import { Component } from '@angular/core';
import { DashboardService } from './services/dashboard.service';
import { User } from './models/models';
import { Observable } from 'rxjs/internal/Observable';

@Component({
  selector: 'app-root',
  template: `
    <header class="topbar">
      <strong>PulseDash</strong> · Helios Analytics
<span class="who" *ngIf="selected$ | async as selected">Viewing: {{ selected.name }}</span>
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

   selected$: Observable<User | null>;

  constructor(private dashboard: DashboardService) {
    this.selected$ = this.dashboard.selectedUser$;
  }
}
