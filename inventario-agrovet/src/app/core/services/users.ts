import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface User {
  id?: number;
  first_name: string;
  last_name: string;
  phone?: string;
  email: string;
  password?: string;
  roleId: number;
  is_active?: boolean;  // Debe llamarse igual que en la BD
}


@Injectable({ providedIn: 'root' })
export class UserService {

  private apiUrl = `${environment.apiUrl}/users`; 

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  createUser(data: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, data);
  }

  updateUser(id: number, data: Partial<User>): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/${id}`, data);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
    // NUEVO — Activar / Inactivar usuario
 toggleUserStatus(id: number, isActive: boolean): Observable<User> {
  // Siempre PATCH /users/:id
  return this.http.patch<User>(`${this.apiUrl}/${id}`, { is_active: isActive });
}

}
