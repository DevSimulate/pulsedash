import { Component, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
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
export class AppComponent implements OnDestroy {
  selected: User | null = null;

  private destroyed = new Subject<void>();

  constructor(private dashboard: DashboardService) {
    this.dashboard.selectedUser$
      .pipe(takeUntil(this.destroyed))
      .subscribe(u => (this.selected = u));
  }

  ngOnDestroy(): void {
    this.destroyed.next();
    this.destroyed.complete();
  }
}
