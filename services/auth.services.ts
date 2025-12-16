// services/auth.service.ts
import { LoginCredentials, AuthResponse, SignUpCredentials } from '@/types';
import { cookies } from 'next/headers';

const BACKEND_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

async function parseJsonSafe(response: Response) {
  try {
    return await response.json();
  } catch (error) {
    const text = await response.text();
    throw new Error(text || 'Invalid response from server');
  }
}

export const authService = {
  async checkUsernameAvailability(username: string): Promise<boolean> {
    try {
      const response = await fetch(`${BACKEND_URL}auth/check-username/?username=${encodeURIComponent(username)}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        const error = await parseJsonSafe(response);
        throw new Error(error.detail || 'Failed to check username availability');
      }
      const data = await parseJsonSafe(response);

      // request will return { "error": "Username already taken" } if not available
      if (data.error) {
        return false
      }

      // request will return { "message": "Username is available" } if available
      return true;
    } catch (error) {
      console.error('Check username error:', error);
      throw error;
    }
  },

  async login(credentials: LoginCredentials) {
    try {
      // Call Django backend directly
      const response = await fetch(`${BACKEND_URL}auth/login-via-password/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const error = await parseJsonSafe(response);
        throw new Error(error.detail || 'Login failed');
      }

      const data: AuthResponse = await parseJsonSafe(response);


      // Set httpOnly cookies
      const cookieStore = await cookies();

      await cookieStore.set('access_token', data.access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24, // 1 day
        path: '/',
      });

      await cookieStore.set('refresh_token', data.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
      });


      return data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  async signup(credentials: SignUpCredentials) {
    try {
      let attemptsToGenerateUsername: number = 0;
      let isUsernameAvailable: boolean = false;
      while (!isUsernameAvailable && attemptsToGenerateUsername < 5) {
        const username: string = `user-${Math.floor(Math.random() * 1000000)}`;
        isUsernameAvailable = await this.checkUsernameAvailability(username);
        console.log('Generated username:', username, 'Available:', isUsernameAvailable, 'attempts:', attemptsToGenerateUsername);
        attemptsToGenerateUsername += 1;
      }

      const response = await fetch(`${BACKEND_URL}auth/signup/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: credentials.firstName,
          last_name: credentials.lastName,
          email: credentials.email,
          phone: credentials.phone,
          username: credentials.username,
          password: credentials.password,
          confirm_password: credentials.confirmPassword,
        }),
      });

      if (!response.ok) {
        const error = await parseJsonSafe(response);
        throw new Error(error.detail || error.message || 'Signup failed');
      }

      const data = await parseJsonSafe(response);

      // If backend returns tokens on signup, store them
      if (data?.access_token && data?.refresh_token) {
        const cookieStore = await cookies();
        cookieStore.set('access_token', data.access_token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 60 * 60 * 24,
          path: '/',
        });

        cookieStore.set('refresh_token', data.refresh_token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 60 * 60 * 24 * 7,
          path: '/',
        });
      }

      return data;
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  },

  async logout() {
    try {
      const cookieStore = await cookies();
      const refreshToken = cookieStore.get('refresh_token')?.value;

      // Call Django backend logout
      if (refreshToken) {
        await fetch(`${BACKEND_URL}auth/logout/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh: refreshToken }),
        });
      }

      // Clear cookies
      cookieStore.delete('access_token');
      cookieStore.delete('refresh_token');
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  },

  async refreshToken() {
    try {
      const cookieStore = await cookies();
      const refreshToken = cookieStore.get('refresh_token')?.value;

      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await fetch(`${BACKEND_URL}auth/token/refresh/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });

      if (!response.ok) {
        throw new Error('Token refresh failed');
      }

      const data = await response.json();
      const newAccessToken = data.access_token || data.access;

      if (!newAccessToken) {
        throw new Error('No access token in refresh response');
      }

      // Update access token cookie
      cookieStore.set('access_token', newAccessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24,
        path: '/',
      });

      return data;
    } catch (error) {
      console.error('Token refresh error:', error);
      throw error;
    }
  },
};