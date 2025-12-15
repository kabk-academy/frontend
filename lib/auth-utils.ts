// lib/auth-utils.ts
import { cookies } from 'next/headers';

/**
 * Check if user is authenticated (has valid access token)
 * Use this in Server Components
 */
export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('access_token')?.value;
  return !!accessToken;
}

/**
 * Get current user from token
 * Use this in Server Components to get user info
 */
export async function getCurrentUser() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('access_token')?.value;
  
  if (!accessToken) {
    return null;
  }
  
  try {
    // Decode JWT to get user info (you might want to add jwt-decode package)
    // For now, return a placeholder
    return { token: accessToken };
  } catch (error) {
    return null;
  }
}

/**
 * Get access token from cookies
 * Use this in API routes
 */
export async function getAccessToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get('access_token')?.value || null;
}
