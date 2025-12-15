import { SessionContextType } from '@/types'
import { getAccessToken } from '@/lib/auth-utils'
import { SessionProvider } from './session-context'
import { ReactNode } from 'react'
import { serverApiClient } from '@/lib/server-api-client'
import { cookies } from 'next/headers'

export async function SessionWrapper({ children }: { children: ReactNode }) {
  const accessToken = await getAccessToken()
  
  let session: SessionContextType = {
    user: null,
    isAuthenticated: false
  }

  if (accessToken) {
    try {
      const userData = await serverApiClient.get<{
        id: number
        full_name: string
        username: string
        email: string
        phone?: string
        avatar_url?: string
        role?: string
      }>('auth/user/')


      session = {
        user: {
          id: userData.id.toString(),
          fullName: userData.full_name,
          email: userData.email || '',
          phone: userData.phone || '',
          username: userData.username || '',
          avatar: userData.avatar_url || undefined,
          role: userData.role || 'student',
        },
        isAuthenticated: true,
      }
    } catch (error) {
      console.error('Failed to fetch user data:', error)
      // If token refresh failed, clear the invalid tokens
      const cookieStore = await cookies()
      cookieStore.delete('access_token')
      cookieStore.delete('refresh_token')
    }
  }

  return (
    <SessionProvider session={session}>
      {children}
    </SessionProvider>
  )
}
