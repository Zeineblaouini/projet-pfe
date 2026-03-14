export interface Concours {
  id: number;
  titre: string;
  description: string;
  dateLimite: string;
  actif: boolean;
  nombrePostes: number;
}

export interface ConcoursRequest {
  titre: string;
  description: string;
  dateLimite: string;
  actif: boolean;
  nombrePostes: number;
}
