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
      const response = await serverApiClient.get<{
        message: string
        user_data: {
          id: number
          full_name: string
          username: string
          email: string
          phone?: string
          image?: string
          role?: string
        }
      }>('auth/user/')


      const userData = response.user_data

      session = {
        user: {
          id: userData.id,
          fullName: userData.full_name,
          email: userData.email,
          phone: userData.phone || '',
          username: userData.username,
          avatar: userData.image,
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
