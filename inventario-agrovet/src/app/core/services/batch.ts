import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Batch {
  id?: number;
  productId: number;        // Coincide con CreateBatchDto
  entryDetailId: number;    // Coincide con CreateBatchDto
  quantity: number;
  entry_date: string;       // formato ISO (YYYY-MM-DD)
  expiration_date?: string | null;
}

@Injectable({ providedIn: 'root' })
export class BatchService {
  private apiUrl = `${environment.apiUrl}/batch`;

  constructor(private http: HttpClient) {}

  getBatches(): Observable<Batch[]> {
    return this.http.get<Batch[]>(this.apiUrl);
  }

  getBatchById(id: number): Observable<Batch> {
    return this.http.get<Batch>(`${this.apiUrl}/${id}`);
  }

  crearBatch(batch: Batch): Observable<Batch> {
    // Mapeamos los nombres de propiedades para backend
    const payload = {
      productId: batch.productId,
      entryDetailId: batch.entryDetailId,
      quantity: batch.quantity,
      entry_date: batch.entry_date,
      expiration_date: batch.expiration_date || null
    };
    return this.http.post<Batch>(this.apiUrl, payload);
  }

  actualizarBatch(id: number, batch: Partial<Batch>): Observable<Batch> {
    const payload: any = { ...batch };
    // Si viene expiration_date undefined, se envía null al backend
    if (payload.expiration_date === undefined) {
      payload.expiration_date = null;
    }
    return this.http.patch<Batch>(`${this.apiUrl}/${id}`, payload);
  }

  eliminarBatch(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
