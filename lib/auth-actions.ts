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

export async function googleLoginAction() {
  'use server'
  
  const googleClientId = process.env.GOOGLE_CLIENT_ID
  const redirectUri = process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'
  
  if (!googleClientId) {
    throw new Error('Google Client ID not configured')
  }
  
  const params = new URLSearchParams({
    client_id: googleClientId,
    redirect_uri: `${redirectUri}/api/auth/callback/google`,
    response_type: 'code',
    scope: 'openid email profile',
    access_type: 'offline',
    prompt: 'consent',
  })
  
  redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`)
}

export async function signupAction(
  _previousState: string | null,
  formData: FormData
): Promise<string | null> {
  try {
    const firstName = formData.get('firstName') as string
    const lastName = formData.get('lastName') as string
    const email = formData.get('email') as string
    const phone = formData.get('phone') as string
    const password = formData.get('password') as string
    const confirmPassword = formData.get('confirmPassword') as string

        
    // Validate inputs
    if (!firstName || !lastName || !password || !confirmPassword) {
      return 'لطفا تمامی فیلدهای الزامی را پر کنید'
    }

    if (!email && !phone) {
      return 'لطفا حداقل یک روش تماس (ایمیل یا تلفن) را وارد کنید'
    }

    if (password !== confirmPassword) {
      return 'رمز عبور و تکرار آن مطابقت ندارند'
    }

    const credentials = {
      firstName,
      lastName,
      email: email || undefined,
      phone: phone || undefined,
      password,
      confirmPassword,
    }

    await authService.signup(credentials)
  } catch (error) {
    console.error('Signup failed:', error)
    if (error instanceof Error) {
      return error.message
    }
    return 'ثبت‌نام ناموفق. لطفا اطلاعات خود را بررسی کنید.'
  }

  // Redirect after signup (outside try-catch to avoid catching Next.js redirect)
  redirect('/dashboard')
}
