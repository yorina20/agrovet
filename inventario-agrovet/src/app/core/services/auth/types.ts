import { User } from '../user/user.model';

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface Role {
  id: number;
  name: string;
}

export interface AuthUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: string; // 👈 IMPORTANTE: era Role, ahora string
}

export interface LoginResponse {
  access_token: string;
  user: AuthUser;
}

