import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Product {
  id?: number;
  name: string;
  description?: string | null;
  min_stock?: number;
  max_stock?: number;
  image_url?: string | null;

  subcategory_id: number;
  unit_id: number;
  cluster_id: number;

  // Opcionales para visualización
  current_stock?: number;
  expiration_date?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = `${environment.apiUrl}/product`;

  constructor(private http: HttpClient) {}

  // Obtener todos los productos
  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  // Obtener producto por ID
  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  // Crear producto (FormData por imagen)
  create(data: FormData): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, data);
  }

  // Actualizar producto
  update(id: number, data: Partial<Product>): Observable<Product> {
    return this.http.patch<Product>(`${this.apiUrl}/${id}`, data);
  }

  // Eliminar producto
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Buscar productos por nombre
  searchByName(name: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}?name=${name}`);
  }

  // Alerta de bajo stock
  getLowStock(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/alerts/low-stock`);
  }

  // Actualizar stock
  updateStock(id: number, current_stock: number): Observable<Product> {
    return this.http.patch<Product>(`${this.apiUrl}/${id}`, { current_stock });
  }
}
