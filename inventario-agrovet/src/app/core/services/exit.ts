import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

// LO QUE EL BACKEND ESPERA (CreateExitDto)
export interface ExitPayload {
  userId: number;
  date: string;
  reason: string;
  details?: any[];   // solo si se envía junto con createMany (no recomendado)
}

export interface Exit {
  id?: number;
  userId: number;
  date: string;
  reason: string;
}

@Injectable({ providedIn: 'root' })
export class ExitService {
  private apiUrl = `${environment.apiUrl}/exit`;

  constructor(private http: HttpClient) {}

  getExits(): Observable<Exit[]> {
    return this.http.get<Exit[]>(this.apiUrl);
  }

  getExitById(id: number): Observable<Exit> {
    return this.http.get<Exit>(`${this.apiUrl}/${id}`);
  }

  crearExit(exit: ExitPayload): Observable<Exit> {
    return this.http.post<Exit>(this.apiUrl, exit);
  }

  actualizarExit(id: number, exit: Partial<ExitPayload>): Observable<Exit> {
    return this.http.patch<Exit>(`${this.apiUrl}/${id}`, exit);
  }

  eliminarExit(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
