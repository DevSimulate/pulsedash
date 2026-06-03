import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { catchError } from 'rxjs/operators';
import { DashboardService } from '../services/dashboard.service';
import { Alert } from '../models/models';

/**
 * Alerts panel. Uses OnPush for performance — alerts don't change often.
 */
@Component({
  selector: 'app-alerts',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="alerts">
      <div class="alert" *ngFor="let a of alerts" [class]="a.severity">
        <span>{{ a.message }}</span>
        <button *ngIf="!a.acknowledged" (click)="ack(a)">Acknowledge</button>
        <span *ngIf="a.acknowledged" class="ok">✓ acknowledged</span>
      </div>
    </div>
  `,
})
export class AlertsComponent implements OnInit {
  alerts: Alert[] = [];

  constructor(private dashboard: DashboardService) {}

  ngOnInit(): void {
    this.dashboard.getAlerts()
      .pipe(catchError(() => []))
      .subscribe(list => {
        this.alerts = list;
      });
  }

  ack(a: Alert): void {
    this.dashboard.acknowledge(a);
  }
}
