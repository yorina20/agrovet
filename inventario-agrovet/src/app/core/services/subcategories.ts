import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Subcategory {
  id: number;
  name: string;
  category: {
    id: number;
    name: string;
  };
}


@Injectable({ providedIn: 'root' })
export class SubcategoriesService {
  private apiUrl = `${environment.apiUrl}/subcategory`;

  constructor(private http: HttpClient) {}

  // Obtener todas
  getSubcategories(): Observable<Subcategory[]> {
    return this.http.get<Subcategory[]>(this.apiUrl);
  }

  // Obtener por id
  getSubcategoryById(id: number): Observable<Subcategory> {
    return this.http.get<Subcategory>(`${this.apiUrl}/${id}`);
  }

  // Obtener subcategorías por categoría
  getSubcategoriesByCategory(categoryId: number): Observable<Subcategory[]> {
    return this.http.get<Subcategory[]>(`${this.apiUrl}/category/${categoryId}`);
  }

  // Crear subcategoria (formato correcto para tu backend)
  createSubcategory(data: { name: string; categoryId: number }): Observable<Subcategory> {
    return this.http.post<Subcategory>(this.apiUrl, data);
  }

  // Actualizar
  updateSubcategory(id: number, data: Partial<Subcategory>): Observable<Subcategory> {
    return this.http.patch<Subcategory>(`${this.apiUrl}/${id}`, data);
  }

  // Eliminar
  deleteSubcategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
