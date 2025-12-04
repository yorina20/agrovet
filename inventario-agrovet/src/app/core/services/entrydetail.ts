import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface EntryDetail {
  id?: number;
  entryId: number;
  productId: number;
  quantity: number;
  unit_price: number;
  subtotal?: number;          // calculado en backend
  purchase_price?: number;
  expiration_date?: string;
  storage_location: string;

  // Opcionales para visualización
  productName?: string;
  presentationName?: string;
}

@Injectable({ providedIn: 'root' })
export class EntryDetailService {
  private apiUrl = `${environment.apiUrl}/entrydetail`;

  constructor(private http: HttpClient) {}

  // Obtener todos los detalles
  getEntryDetails(): Observable<EntryDetail[]> {
    return this.http.get<EntryDetail[]>(this.apiUrl);
  }

  // Obtener detalle por ID
  getEntryDetailById(id: number): Observable<EntryDetail> {
    return this.http.get<EntryDetail>(`${this.apiUrl}/${id}`);
  }

  // Obtener detalles por entryId
  getByEntry(entryId: number): Observable<EntryDetail[]> {
    return this.http.get<EntryDetail[]>(`${this.apiUrl}/entry/${entryId}`);
  }

  // Crear uno o varios EntryDetails
  crearEntryDetails(entryId: number, details: EntryDetail[]): Observable<EntryDetail[]> {
    const payload = {
      entryId,
      details: details.map(d => ({
        ...d,
        purchase_price: d.purchase_price || null,
        expiration_date: d.expiration_date || null
      }))
    };
    return this.http.post<EntryDetail[]>(this.apiUrl, payload);
  }

  // Actualizar detalle
  actualizarEntryDetail(id: number, detail: Partial<EntryDetail>): Observable<EntryDetail> {
    const payload: any = { ...detail };
    if (payload.purchase_price === undefined) payload.purchase_price = null;
    if (payload.expiration_date === undefined) payload.expiration_date = null;
    return this.http.patch<EntryDetail>(`${this.apiUrl}/${id}`, payload);
  }

  // Eliminar detalle
  eliminarEntryDetail(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
