'use server'

import { authService } from '@/services/auth.services'
import { redirect } from 'next/navigation'

// Helper function to detect identifier type
function getIdentifierType(identifier: string): 'email' | 'phone' | 'username' {
  // Check if it's an email (contains @)
  if (identifier.includes('@')) {
    return 'email'
  }

  // Check if it's a phone number (digits only, may start with + or 0)
  const phoneRegex = /^[+]?[0-9]{10,}$/
  if (phoneRegex.test(identifier.replace(/\s/g, ''))) {
    return 'phone'
  }

  // Otherwise, it's a username
  return 'username'
}

export async function loginAction(
  _previousState: string | null,
  formData: FormData
): Promise<string | null> {
  try {
    const identifier = formData.get('identifier') as string
    const password = formData.get('password') as string

    // Validate inputs
    if (!identifier || !password) {
      return 'لطفا تمامی فیلدها را پر کنید'
    }

    // Detect identifier type and send appropriate field
    const identifierType = getIdentifierType(identifier)
    const credentials = {
      password,
      [identifierType]: identifier,
    }

    await authService.login(credentials)
  } catch (error) {
    console.error('Login failed:', error)
    if (error instanceof Error) {
      return error.message
    }
    return 'ورود ناموفق. لطفا اطلاعات خود را بررسی کنید.'
  }

  // Redirect after login (outside try-catch to avoid catching Next.js redirect)
  redirect('/dashboard')
}

export async function logoutAction() {
  'use server'
  
  try {
    await authService.logout()
  } catch (error) {
    console.error('Logout failed:', error)
  }
  
  redirect('/')
}
