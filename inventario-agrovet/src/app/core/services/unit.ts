import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

// 🔹 Modelo de unidad
export interface Unit {
  id: number;
  name: string;
  abbreviation: string;
  content_quantity: number; // agregado según DTO
}

@Injectable({
  providedIn: 'root'
})
export class UnitService {
  private apiUrl = `${environment.apiUrl}/unit`;

  constructor(private http: HttpClient) {}

  // Obtener todas las unidades
  getUnidades(): Observable<Unit[]> {
    return this.http.get<Unit[]>(this.apiUrl);
  }

  // Obtener una unidad por ID
  getUnidadById(id: number): Observable<Unit> {
    return this.http.get<Unit>(`${this.apiUrl}/${id}`);
  }

  // Crear unidad
  createUnidad(unit: Omit<Unit, 'id'>): Observable<Unit> {
    return this.http.post<Unit>(this.apiUrl, unit);
  }

  // Actualizar unidad
  updateUnidad(id: number, unit: Partial<Unit>): Observable<Unit> {
    return this.http.patch<Unit>(`${this.apiUrl}/${id}`, unit);
  }

  // Eliminar unidad
  deleteUnidad(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
