export interface AdminUser {
  id: number;
  nom: string;
  prenom: string;
  username: string;
  email: string;
  role: 'ADMIN';
  enabled: boolean;
}

export interface CreateAdminRequest {
  nom: string;
  prenom: string;
  username: string;
  email: string;
  password: string;
}

export interface UpdateAdminStatusRequest {
  enabled: boolean;
}
