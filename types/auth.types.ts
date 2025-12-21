export interface SignUpCredentials {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  username?: string;
  password: string;
  confirmPassword: string;
}

export interface LoginCredentials {
  email?: string;
  phone?: string;
  username?: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  message?: string;
  user?: {
    id: number;
    username: string;
    email: string;
  };
  user_data?: {
    email: string;
    phone: string;
    full_name: string;
    image: string | null;
  };
}

export interface User {
  id: number;
  fullName: string;
  username?: string;
  email: string;
  phone: string;
  avatar?: string;
  role: string | "student";
}

export interface SessionContextType {
  user: User | null;
  isAuthenticated: boolean;
}
