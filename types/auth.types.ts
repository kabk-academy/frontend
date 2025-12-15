export interface LoginCredentials {
  identifier: string;
  password: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: {
    id: number;
    username: string;
    email: string;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  role: string | "student";
}

export interface SessionContextType {
  user: User | null;
  isAuthenticated: boolean;
}
