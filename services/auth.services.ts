// services/auth.service.ts
import { apiClient } from '@/lib/api-client';
import { LoginCredentials, AuthResponse } from '@/types';

export const authService = {
  async login(credentials: LoginCredentials) {
    // Call Next.js API route which handles Django backend call and sets httpOnly cookies
    const response = await apiClient.post<AuthResponse>(
      '/api/auth/login',
      credentials
    );
    
    return response;
  },

  async logout() {
    // Call Next.js API route which handles Django backend call and clears cookies
    await apiClient.post('/api/auth/logout', {});
  },

  async refreshToken() {
    // Call Next.js API route which handles Django backend call and updates cookies
    const response = await apiClient.post<{ access: string }>(
      '/api/auth/refresh',
      {}
    );
    
    return response;
  },
};