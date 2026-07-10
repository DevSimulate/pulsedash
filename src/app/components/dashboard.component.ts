import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, interval } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { DashboardService } from '../services/dashboard.service';
import { Metric } from '../models/models';

/**
 * Top-level dashboard: metric tiles that refresh every few seconds.
 */
@Component({
  selector: 'app-dashboard',
  template: `
    <div class="metrics">
      <div class="tile" *ngFor="let m of metrics">
        <div class="label">{{ m.label }}</div>
        <div class="value">{{ m.value | number }}</div>
        <div class="delta" [class.up]="m.delta >= 0">{{ m.delta }}%</div>
      </div>
    </div>
    <div class="refreshed">Refreshed {{ refreshCount }} times</div>
  `,
})
export class DashboardComponent implements OnInit, OnDestroy {
  metrics: Metric[] = [];
  refreshCount = 0;

  private destroyed = new Subject<void>();

  constructor(private dashboard: DashboardService) {}

  ngOnInit(): void {
    this.load();

    // Auto-refresh the metrics every 5 seconds.
    interval(5000)
      .pipe(takeUntil(this.destroyed))
      .subscribe(() => {
        this.refreshCount++;
        this.load();
      });
  }

  ngOnDestroy(): void {
    this.destroyed.next();
    this.destroyed.complete();
  }

  private load(): void {
    this.dashboard.getMetrics()
      .pipe(takeUntil(this.destroyed))
      .subscribe(m => {
        // Update the existing array's contents in place.
        this.metrics.length = 0;
        m.forEach(metric => this.metrics.push(metric));
      });
  }
}
