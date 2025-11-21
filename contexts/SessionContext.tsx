"use client"

import React, { createContext, useContext, ReactNode } from 'react'

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: string
}

interface SessionContextType {
  user: User | null
  isAuthenticated: boolean
}

const SessionContext = createContext<SessionContextType | undefined>(undefined)

// Static user data - replace with real auth later
const STATIC_USER: User = {
  id: "1",
  name: "محمد فروتن",
  email: "foroutan@kabk.academy",
  avatar: "/avatars/default.jpg",
  role: "student"
}

export function SessionProvider({ children }: { children: ReactNode }) {
  // For now, we always have a logged-in user with static data
  const session: SessionContextType = {
    user: STATIC_USER,
    isAuthenticated: true
  }

  return (
    <SessionContext.Provider value={session}>
      {children}
    </SessionContext.Provider>
  )
}

export function useSession() {
  const context = useContext(SessionContext)
  if (context === undefined) {
    throw new Error('useSession must be used within a SessionProvider')
  }
  return context
}
