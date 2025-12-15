import { SessionContextType } from '@/types'
import { getAccessToken } from '@/lib/auth-utils'
import { SessionProvider } from './session-context'
import { ReactNode } from 'react'

export async function SessionWrapper({ children }: { children: ReactNode }) {
  const accessToken = await getAccessToken()
  let session: SessionContextType = {
    user: null,
    isAuthenticated: false
  }

  if (accessToken) {
    try {
      const response = await fetch('http://localhost:8000/api/v1/auth/me/', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      })

      if (response.ok) {
        const userData = await response.json()
        session = {
          user: {
            id: userData.id.toString(),
            name: userData.name || userData.username,
            email: userData.email,
            phone: userData.phone || '',
            avatar: userData.avatar_url || undefined,
            role: userData.role || 'student',
          },
          isAuthenticated: true,
        }
      }
    } catch (error) {
      console.error('Failed to fetch user data:', error)
    }
  }

  return (
    <SessionProvider session={session}>
      {children}
    </SessionProvider>
  )
}
