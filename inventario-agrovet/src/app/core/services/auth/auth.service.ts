import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Observable, tap } from 'rxjs';
import { LoginResponse } from './types';

@Injectable({ providedIn: 'root' })
export class AuthService {
  getUserFromToken() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

  private apiUrl = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) {}

  private normalizeRole(raw: any): string {
    // Acepta: string | { name: string } | undefined
    const name =
      typeof raw === 'string' ? raw :
      raw && typeof raw.name === 'string' ? raw.name :
      '';
    return name.trim().toUpperCase(); // formato canónico, ej. 'ADMINISTRADOR' o 'ALMACENERO'
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap(res => {
        const roleNormalized = this.normalizeRole(res.user?.role);
        localStorage.setItem('token', res.access_token);
        localStorage.setItem('user', JSON.stringify(res.user));
        localStorage.setItem('rol', roleNormalized);
      })
    );
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLogged(): boolean {
    return !!localStorage.getItem('token');
  }

  getUser() {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  }

  getUserRole(): string {
    return localStorage.getItem('rol') || '';
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('rol');
  }
}
