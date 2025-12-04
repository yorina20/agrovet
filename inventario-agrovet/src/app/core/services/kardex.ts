import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Kardex {
  id?: number;
  entry_detail_id?: number | null;
  exit_detail_id?: number | null;
  created_at?: string;
}

@Injectable({ providedIn: 'root' })
export class KardexService{
  private apiUrl = `${environment.apiUrl}/kardex`;

  constructor(private http: HttpClient) {}

  getKardex(): Observable<Kardex[]> {
    return this.http.get<Kardex[]>(this.apiUrl);
  }

  getKardexById(id: number): Observable<Kardex> {
    return this.http.get<Kardex>(`${this.apiUrl}/${id}`);
  }

  crearKardex(kardex: Kardex): Observable<Kardex> {
    return this.http.post<Kardex>(this.apiUrl, kardex);
  }

  actualizarKardex(id: number, kardex: Partial<Kardex>): Observable<Kardex> {
    return this.http.patch<Kardex>(`${this.apiUrl}/${id}`, kardex);
  }

  eliminarKardex(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
