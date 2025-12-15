'use client'

import { SessionContextType } from '@/types'
import React, { createContext, useContext, ReactNode } from 'react'

const SessionContext = createContext<SessionContextType | undefined>(undefined)

export function SessionProvider({ 
  children, 
  session 
}: { 
  children: ReactNode
  session: SessionContextType
}) {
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
