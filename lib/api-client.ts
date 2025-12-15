import { ApiError } from "@/types";

/**
 * Client-side API client for use in Client Components
 * Automatically sends httpOnly cookies with requests
 * 
 * Routes starting with /api/auth/ go to Next.js (relative path)
 * Other routes go to Django backend (with NEXT_PUBLIC_API_BASE_URL)
 */
class ApiClient {
  private baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

  private isNextjsRoute(endpoint: string): boolean {
    return endpoint.startsWith('/api/auth/');
  }

  private getFullURL(endpoint: string): string {
    if (this.isNextjsRoute(endpoint)) {
      // Next.js routes need absolute URL in Server Components/Actions
      const baseUrl = process.env.NEXTAUTH_URL || 
                      process.env.VERCEL_URL || 
                      'http://localhost:3000';
      return `${baseUrl}${endpoint}`;
    }
    // Django backend routes use base URL
    return `${this.baseURL}${endpoint}`;
  }

  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(options?.headers as { [key: string]: string }),
    }

    const url = this.getFullURL(endpoint);
    console.log('API Request:', url);

    const response = await fetch(url, {
      ...options,
      headers,
      credentials: 'include', // Important: send cookies with requests
    })

      if (!response.ok) {
        const error: ApiError = await response.json().catch(() => ({
          detail: "An error occurred",
        }));
        throw new Error(error.detail );
      }

      return response.json() as Promise<T>;
  }

  public async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'GET',
    });
  }
  
  public async post<T>(
    endpoint: string,
    body?: unknown,
  ): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  public async patch<T>(
    endpoint: string,
    body?: unknown,
  ): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(body),
    });
  }

  public async delete<T>(
    endpoint: string,
  ): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
    });
  }
}

export const apiClient = new ApiClient();