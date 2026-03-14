import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { Concours, ConcoursRequest } from '../models/concours.models';

@Injectable({ providedIn: 'root' })
export class ConcoursService {
  constructor(private readonly http: HttpClient) {}

  list(): Observable<Concours[]> {
    return this.http.get<Concours[]>(`${API_BASE_URL}/api/concours`);
  }

  create(payload: ConcoursRequest): Observable<Concours> {
    return this.http.post<Concours>(`${API_BASE_URL}/api/concours`, payload);
  }

  update(id: number, payload: ConcoursRequest): Observable<Concours> {
    return this.http.put<Concours>(`${API_BASE_URL}/api/concours/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API_BASE_URL}/api/concours/${id}`);
  }
}
