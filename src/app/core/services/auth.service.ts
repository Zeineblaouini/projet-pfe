import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, tap, catchError } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { LoginRequest, RegisterRequest, UserProfileResponse, UserRole } from '../models/auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly credentialsKey = 'recrutement_auth_credentials';
  private readonly currentUserKey = 'recrutement_current_user';
  private readonly currentUserSubject = new BehaviorSubject<UserProfileResponse | null>(null);

  readonly currentUser$ = this.currentUserSubject.asObservable();

  constructor(private readonly http: HttpClient) {
    this.restoreUserFromStorage();
    this.tryRefreshProfile();
  }

  login(identifier: string, password: string): Observable<UserProfileResponse> {
    const payload: LoginRequest = { identifier, password };
    return this.http.post<UserProfileResponse>(`${API_BASE_URL}/api/auth/login`, payload).pipe(
      tap((user) => {
        this.saveCredentials(user.username, password);
        this.setCurrentUser(user);
      })
    );
  }

  register(payload: RegisterRequest): Observable<UserProfileResponse> {
    return this.http.post<UserProfileResponse>(`${API_BASE_URL}/api/auth/register`, payload);
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${API_BASE_URL}/api/auth/logout`, {}).pipe(
      catchError(() => of(void 0)),
      tap(() => this.clearSession())
    );
  }

  getProfile(): Observable<UserProfileResponse> {
    return this.http.get<UserProfileResponse>(`${API_BASE_URL}/api/auth/me`).pipe(
      tap((user) => this.setCurrentUser(user))
    );
  }

  getCurrentUser(): UserProfileResponse | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return !!this.getStoredCredentials() && !!this.currentUserSubject.value;
  }

  hasAnyRole(roles: UserRole[]): boolean {
    const user = this.getCurrentUser();
    return !!user && roles.includes(user.role);
  }

  getBasicToken(): string | null {
    return this.getStoredCredentials();
  }

  clearSession(): void {
    this.removeStorage(this.credentialsKey);
    this.removeStorage(this.currentUserKey);
    this.currentUserSubject.next(null);
  }

  private tryRefreshProfile(): void {
    if (!this.getStoredCredentials()) {
      return;
    }

    this.getProfile().pipe(catchError(() => {
      this.clearSession();
      return of(null);
    })).subscribe();
  }

  private setCurrentUser(user: UserProfileResponse): void {
    this.currentUserSubject.next(user);
    this.writeStorage(this.currentUserKey, JSON.stringify(user));
  }

  private saveCredentials(identifier: string, password: string): void {
    const token = btoa(`${identifier}:${password}`);
    this.writeStorage(this.credentialsKey, token);
  }

  private restoreUserFromStorage(): void {
    const rawUser = this.readStorage(this.currentUserKey);
    if (!rawUser) {
      return;
    }

    try {
      this.currentUserSubject.next(JSON.parse(rawUser) as UserProfileResponse);
    } catch {
      this.removeStorage(this.currentUserKey);
    }
  }

  private getStoredCredentials(): string | null {
    return this.readStorage(this.credentialsKey);
  }

  private writeStorage(key: string, value: string): void {
    if (typeof window === 'undefined') {
      return;
    }
    window.localStorage.setItem(key, value);
  }

  private readStorage(key: string): string | null {
    if (typeof window === 'undefined') {
      return null;
    }
    return window.localStorage.getItem(key);
  }

  private removeStorage(key: string): void {
    if (typeof window === 'undefined') {
      return;
    }
    window.localStorage.removeItem(key);
  }
}
