// lib/server-api-client.ts
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';

const BACKEND_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

/**
 * Server-side API client that reads tokens from cookies
 * Use this in Server Components and API routes
 */
export class ServerApiClient {
  private async getAuthHeaders() {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('access_token')?.value;
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }
    
    return headers;
  }

  private async refreshAccessToken(): Promise<boolean> {
    try {
      const cookieStore = await cookies();
      const refreshToken = cookieStore.get('refresh_token')?.value;

      if (!refreshToken) {
        return false;
      }

      const response = await fetch(`${BACKEND_URL}auth/token/refresh/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });

      if (!response.ok) {
        return false;
      }

      const data = await response.json();
      const newAccessToken = data.access_token || data.access;

      if (!newAccessToken) {
        return false;
      }

      // Update access token cookie
      cookieStore.set('access_token', newAccessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24,
        path: '/',
      });

      return true;
    } catch (error) {
      console.error('Token refresh failed:', error);
      return false;
    }
  }

  async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const headers = await this.getAuthHeaders();
    
    let response = await fetch(`${BACKEND_URL}${endpoint}`, {
      ...options,
      headers: {
        ...headers,
        ...(options?.headers as { [key: string]: string }),
      },
    });

    // If we get 401, try to refresh token and retry once
    if (response.status === 401) {
      const refreshed = await this.refreshAccessToken();
      
      if (refreshed) {
        // Retry the request with new token
        const newHeaders = await this.getAuthHeaders();
        response = await fetch(`${BACKEND_URL}${endpoint}`, {
          ...options,
          headers: {
            ...newHeaders,
            ...(options?.headers as { [key: string]: string }),
          },
        });
      }
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        detail: 'An error occurred',
      }));
      if (response.status === 404) {
        notFound();
      }
      throw new Error(error.detail);
    }

    return response.json() as Promise<T>;
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'GET',
    });
  }

  async post<T>(endpoint: string, body?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  async patch<T>(endpoint: string, body?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(body),
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
    });
  }
}

export const serverApiClient = new ServerApiClient();
