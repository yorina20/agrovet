import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Cluster {
  id?: number;
  code: string;
  name: string;
  description?: string | null;
  unit_base: string;
}

@Injectable({ providedIn: 'root' })
export class ClusterService {
  private apiUrl = `${environment.apiUrl}/cluster`;

  constructor(private http: HttpClient) {}

  // Obtener todos los clusters
  getClusters(): Observable<Cluster[]> {
    return this.http.get<Cluster[]>(this.apiUrl);
  }

  // Obtener un cluster por ID
  getClusterById(id: number): Observable<Cluster> {
    return this.http.get<Cluster>(`${this.apiUrl}/${id}`);
  }

  // Crear un cluster
  crearCluster(cluster: Cluster): Observable<Cluster> {
    const payload = {
      ...cluster,
      description: cluster.description || null
    };
    return this.http.post<Cluster>(this.apiUrl, payload);
  }

  // Actualizar un cluster
  actualizarCluster(id: number, cluster: Partial<Cluster>): Observable<Cluster> {
    const payload: any = { ...cluster };
    if (payload.description === undefined) {
      payload.description = null;
    }
    return this.http.patch<Cluster>(`${this.apiUrl}/${id}`, payload);
  }

  // Eliminar un cluster
  eliminarCluster(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
