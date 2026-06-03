import { Component, OnInit } from '@angular/core';
import { interval } from 'rxjs';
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
export class DashboardComponent implements OnInit {
  metrics: Metric[] = [];
  refreshCount = 0;

  constructor(private dashboard: DashboardService) {}

  ngOnInit(): void {
    this.load();

    // Auto-refresh the metrics every 5 seconds.
    interval(5000).subscribe(() => {
      this.refreshCount++;
      this.load();
    });
  }

  private load(): void {
    this.dashboard.getMetrics().subscribe(m => {
      // Update the existing array's contents in place.
      this.metrics.length = 0;
      m.forEach(metric => this.metrics.push(metric));
    });
  }
}
