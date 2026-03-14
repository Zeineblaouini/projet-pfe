import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { AdminUser, CreateAdminRequest, UpdateAdminStatusRequest } from '../models/admin.models';

@Injectable({ providedIn: 'root' })
export class AdminManagementService {
  constructor(private readonly http: HttpClient) {}

  list(): Observable<AdminUser[]> {
    return this.http.get<AdminUser[]>(`${API_BASE_URL}/api/admins`);
  }

  create(payload: CreateAdminRequest): Observable<AdminUser> {
    return this.http.post<AdminUser>(`${API_BASE_URL}/api/admins`, payload);
  }

  updateStatus(id: number, payload: UpdateAdminStatusRequest): Observable<AdminUser> {
    return this.http.put<AdminUser>(`${API_BASE_URL}/api/admins/${id}/status`, payload);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${API_BASE_URL}/api/admins/${id}`);
  }
}
