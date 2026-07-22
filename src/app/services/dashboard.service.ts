import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User, Metric, Alert } from '../models/models';

/**
 * Central data service for the Helios admin dashboard. Holds the shared
 * selected-user state and serves metrics, users, and alerts.
 *
 * (HTTP calls are stubbed with `of(...).pipe(delay())` to simulate latency
 * without a backend.)
 */
@Injectable({ providedIn: 'root' })
export class DashboardService {

  // Shared selection state used across components.
  private selectedUser = new BehaviorSubject<User | null>(null);
  selectedUser$ = this.selectedUser.asObservable();

  // The mutable in-memory user list other components read directly.
  users: User[] = [];

  constructor(private http: HttpClient) {}

  setSelectedUser(user: User | null): void {
    this.selectedUser.next(user);
  }

  getMetrics(): Observable<Metric[]> {
    return of([
      { label: 'Active Users', value: 1240, delta: 3.2 },
      { label: 'Sessions', value: 8910, delta: -1.1 },
      { label: 'Errors', value: 12, delta: -8.0 },
    ]).pipe(delay(300));
  }

  getUsers(): Observable<User[]> {
    const data: User[] = [
      { id: 1, name: 'Ada Lovelace', email: 'ada@helios.io', role: 'admin', active: true, lastSeen: '2026-06-03T09:00:00Z' },
      { id: 2, name: 'Alan Turing', email: 'alan@helios.io', role: 'manager', active: true, lastSeen: '2026-06-03T08:40:00Z' },
      { id: 3, name: 'Grace Hopper', email: 'grace@helios.io', role: 'member', active: false, lastSeen: '2026-06-02T18:10:00Z' },
    ];
    return of(data).pipe(delay(300));
  }

  // Search users by query. Each keystroke calls this.
  searchUsers(query: string): Observable<User[]> {
    const filtered = this.users.filter(u =>
      u.name.toLowerCase().includes(query.toLowerCase()));
    return of(filtered).pipe(delay(400));
  }

  // getAlerts(): Observable<Alert[]> {
  //   return of([
  //     { id: 1, severity: 'high', message: 'CPU > 90% on web-3', acknowledged: false },
  //     { id: 2, severity: 'low', message: 'New deploy completed', acknowledged: false },
  //   ]).pipe(delay(200));
  // }


    getAlerts(): Observable<Alert[]> {
  const alerts: Alert[] = [
    { id: 1, severity: 'high', message: 'CPU > 90% on web-3', acknowledged: false },
    { id: 2, severity: 'low', message: 'New deploy completed', acknowledged: true },
    // ...
  ];
  return of(alerts).pipe(delay(200));
}

  acknowledge(alert: Alert): void {
    // Mutates the alert in place.
    alert.acknowledged = true;
  }
}
