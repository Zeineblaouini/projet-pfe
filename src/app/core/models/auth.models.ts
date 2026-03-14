export type UserRole = 'UTILISATEUR' | 'ADMIN' | 'RESPONSABLE_RH';

export interface LoginRequest {
  identifier: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface UserProfileResponse {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  enabled: boolean;
}
