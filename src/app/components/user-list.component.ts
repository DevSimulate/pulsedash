import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { DashboardService } from '../services/dashboard.service';
import { User } from '../models/models';

/**
 * The user table with live search. Each keystroke in the search box queries
 * the backend; results render in the table.
 */
@Component({
  selector: 'app-user-list',
  template: `
    <div class="panel">
      <input [formControl]="search" placeholder="Search users…" />

      <table>
        <tr *ngFor="let u of users">
          <td>{{ u.name }}</td>
          <td>{{ u.email }}</td>
          <td>{{ roleLabel(u) }}</td>
          <td>{{ u.active ? 'Active' : 'Inactive' }}</td>
          <td><button (click)="select(u)">View</button></td>
        </tr>
      </table>

      <div class="count">{{ users.length }} users</div>
    </div>
  `,
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  search = new FormControl('');

  constructor(private dashboard: DashboardService) {}

  ngOnInit(): void {
    this.dashboard.getUsers().subscribe(list => {
      this.users = list;
      this.dashboard.users = list;
    });

    // Live search: re-query on every keystroke.
    this.search.valueChanges.subscribe(query => {
      this.dashboard.searchUsers(query ?? '').subscribe(results => {
        this.users = results;
      });
    });
  }

  // Derive a display label for the user's role.
  roleLabel(u: User): string {
    return u.role.charAt(0).toUpperCase() + u.role.slice(1);
  }

  select(u: User): void {
    this.dashboard.setSelectedUser(u);
  }
}
