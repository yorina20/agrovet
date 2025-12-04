import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Entry } from './types';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class EntryService {

  private apiUrl = `${environment.apiUrl}/entry`;

  constructor(private http: HttpClient) {}

  createEntry(entry: Entry): Observable<any> {
    return this.http.post(this.apiUrl, entry);
  }

  getProviders(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/provider`);
  }

  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/product`);
  }
}
