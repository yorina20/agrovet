import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface EntryDetailDto {
  productId: number;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

export interface CreateEntryDto {
  supplierId: number;
  userId: number;
  entryDate: string;              // coincide con el DTO (ISO string)
  documentType?: string | null;   // opcional
  referralGuide?: string | null;  // opcional
  documentNumber?: string | null; // opcional
  details: EntryDetailDto[];
}

export interface Entry {
  id: number;
  supplierId: number;
  userId: number;
  entryDate: string;
  documentType?: string | null;
  referralGuide?: string | null;
  documentNumber?: string | null;
  details: EntryDetailDto[];
}

@Injectable({
  providedIn: 'root',
})
export class EntryService {
  private readonly api = `${environment.apiUrl}/entry`;

  constructor(private http: HttpClient) {}

  // Crear nueva entrada
  create(dto: CreateEntryDto): Observable<Entry> {
    // Aseguramos que los opcionales sean null si no se envían
    const payload = {
      ...dto,
      documentType: dto.documentType || null,
      referralGuide: dto.referralGuide || null,
      documentNumber: dto.documentNumber || null,
    };
    return this.http.post<Entry>(this.api, payload);
  }

  // Obtener todas las entradas
  getAll(): Observable<Entry[]> {
    return this.http.get<Entry[]>(this.api);
  }

  // Obtener una entrada por ID
  getById(id: number): Observable<Entry> {
    return this.http.get<Entry>(`${this.api}/${id}`);
  }
}
