'use client'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { loginAction, googleLoginAction } from '@/lib/auth-actions'
import { useActionState } from 'react'
import Image from 'next/image'

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [error, formAction, isPending] = useActionState(loginAction, null)

  return (
    <form
      action={formAction}
      className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">ورود به حساب کاربری</h1>
          <p className="text-muted-foreground text-sm text-balance">
            ایمیل خود را وارد کنید تا وارد حساب کاربری خود شوید
          </p>
        </div>
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
            {error}
          </div>
        )}
        <Field className='gap-2'>
          <FieldLabel htmlFor="identifier">ایمیل یا شماره موبایل یا نام‌کاربری</FieldLabel>
          <Input
            id="identifier"
            name="identifier"
            type="text"
            placeholder="m@example.com"
            tabIndex={1}
            required disabled={isPending}
          />
        </Field>
        <Field className='gap-2'>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">رمز عبور</FieldLabel>
            <Link
              href="/forget-password"
              className="mr-auto text-sm underline-offset-4 hover:underline"
              tabIndex={4}
            >
              فراموشی رمز عبور؟
            </Link>
          </div>
          <Input
            id="password"
            name="password"
            type="password"
            tabIndex={2}
            required disabled={isPending}
          />
        </Field>
        <Field>
          <Button
            type="submit"
            tabIndex={3}
            disabled={isPending}
          >
            {isPending ? 'درحال ورود...' : 'ورود'}
          </Button>
        </Field>
        <FieldSeparator>یا ادامه با</FieldSeparator>
        <Field>
          <Button 
            variant="outline" 
            type="button" 
            disabled={isPending}
            onClick={() => googleLoginAction()}
          >
            <Image src="/icons/google.svg" alt="Google Logo" width={16} height={16} />
            ورود با گوگل
          </Button>
          <FieldDescription className="text-center">
            حساب کاربری ندارید؟{" "}
            <Link href="/signup" className="underline underline-offset-4">
              ثبت نام
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}
