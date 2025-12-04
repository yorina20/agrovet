import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

import { AuthService } from '../../core/services/auth/auth.service';
import { LoginResponse } from '../../core/services/auth/types';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ]
})
export class Login {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.form.invalid) return;

    const { email, password } = this.form.value;

    this.authService.login(email, password)
      .pipe(
        catchError(err => {
          alert(err.error?.message || 'Usuario o contraseña incorrectos');
          return of(null);
        })
      )
      .subscribe((resp: LoginResponse | null) => {
        if (!resp) return;

        console.log('LOGIN RESPONSE', resp);

        const { user, access_token } = resp;

        // Guardado: token + user (ya hecho en AuthService) — lo repetimos por seguridad
        localStorage.setItem('token', access_token);
        localStorage.setItem('user', JSON.stringify(user));

        // Normaliza role de forma segura (mismo formato que AuthService)
        const rawRole = (user as any)?.role;
        const roleName =
          typeof rawRole === 'string' ? rawRole :
          rawRole && typeof rawRole.name === 'string' ? rawRole.name :
          '';
        const rol = roleName.trim().toUpperCase();
        localStorage.setItem('rol', rol);

        // Navegación por rol (compara sobre el rol normalizado)
        if (rol.includes('ADMIN')) {
          this.router.navigate(['/dashboard']);
        } else if (rol.includes('ALMACEN')) {
          this.router.navigate(['/entradas']);
        } else {
          this.router.navigate(['/dashboard']);
        }
      });
  }
}
