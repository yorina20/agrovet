import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ProductWithPresentation {
  id: number;
  name: string;
  presentations: {
    id: number;
    name: string;
    display_stock: number;
    conversion_factor: number;
  }[];
}

export interface ExitDetail {
  exitId: number;
  productId: number;
  quantity: number;
  unit_price: number;
  subtotal: number;
  purchase_price: number;
  unitPresentationId?: number;
}

@Injectable({ providedIn: 'root' })
export class ExitDetailService {
  private apiUrl = `${environment.apiUrl}/exitdetail`;

  constructor(private http: HttpClient) {}

  getProductsWithStock(): Observable<ProductWithPresentation[]> {
    return this.http.get<ProductWithPresentation[]>(`${environment.apiUrl}/product/with-stock`);
  }

  crearExitDetails(exitId: number, items: ExitDetail[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/${exitId}/VENTA`, items);
  }



  createMany(exitId: number, items: any[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/${exitId}/VENTA`, items);
  }

}