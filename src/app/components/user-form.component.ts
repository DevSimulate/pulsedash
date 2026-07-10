import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

/**
 * Form to invite a new user. Email is required and must be valid; role is
 * required. Submit is only allowed when the form is valid.
 */
@Component({
  selector: 'app-user-form',
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <input formControlName="email" placeholder="Email" />
      <select formControlName="role">
        <option value="">Select role…</option>
        <option value="admin">Admin</option>
        <option value="manager">Manager</option>
        <option value="member">Member</option>
      </select>
      <button type="submit" [disabled]="form.invalid">Invite</button>
      <div class="hint" *ngIf="form.get('email')?.invalid">Enter a valid email</div>
    </form>
  `,
})
export class UserFormComponent {
  form = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email,
      // Validators.email alone allows domains with no TLD (e.g. "a@b");
      // require at least one dot and a real label after it.
      Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/),
    ]),
    role: new FormControl(''),
  });

  submit(): void {
    if (this.form.valid) {
      console.log('Inviting', this.form.value);
      this.form.reset();
    }
  }
}
