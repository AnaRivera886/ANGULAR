import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>Iniciar Sesión</h2>

    <form [formGroup]="form" (ngSubmit)="submit()">

      <label>Email:</label>
      <input type="email" formControlName="email" />

      <label>Contraseña:</label>
      <input type="password" formControlName="password" />

      <button type="submit">Ingresar</button>
    </form>
  `
})
export class LoginComponent {

  private fb = inject(FormBuilder);
  private router = inject(Router);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  submit() {
    if (this.form.valid) {
      // Simulación
      localStorage.setItem('token', '123456');
      this.router.navigateByUrl('/');
    } else {
      this.form.markAllAsTouched();
    }
  }
}
