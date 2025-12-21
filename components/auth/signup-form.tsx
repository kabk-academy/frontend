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
import { signupAction, googleLoginAction } from '@/lib/auth-actions'
import { useActionState } from 'react'
import Image from 'next/image'

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [error, formAction, isPending] = useActionState(signupAction, null)


  return (
    <form action={formAction} className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup className='gap-4'>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">ایجاد حساب کاربری</h1>
          <p className="text-muted-foreground text-sm text-balance">
            فرم زیر را پر کنید تا حساب کاربری خود را ایجاد کنید
          </p>
        </div>
        <Field className='gap-2'>
          <FieldLabel htmlFor="firstName">نام</FieldLabel>
          <Input
            id="firstName"
            name='firstName'
            type="text"
            placeholder="علی"
            required
          />
        </Field>
        <Field className='gap-2'>
          <FieldLabel htmlFor="lastName">نام خانوادگی</FieldLabel>
          <Input
            id="lastName"
            name="lastName"
            type="text"
            placeholder="رضایی"
            required
          />
        </Field>
        <Field className='gap-2'>
          <FieldLabel htmlFor="email">ایمیل</FieldLabel>
          <Input
            dir='ltr'
            id="email"
            name="email"
            type="email"
            placeholder="m@example.com"
          />
          <FieldDescription>
            ایمیل شما برای تماس استفاده خواهد شد. ایمیل شما با کسی به اشتراک گذاشته نخواهد شد.
          </FieldDescription>
        </Field>
        <Field className='gap-2'>
          <FieldLabel htmlFor="phone">تلفن</FieldLabel>
          <Input
            dir='ltr'
            id="phone"
            name="phone"
            type="tel"
            placeholder="+98 912 345 6789"
          />
          <FieldDescription>
            تلفن شما برای تماس استفاده خواهد شد. تلفن شما با کسی به اشتراک گذاشته نخواهد شد.
          </FieldDescription>
        </Field>
        <Field className='gap-2'>
          <FieldLabel htmlFor="password">رمز عبور</FieldLabel>
          <Input
            id="password"
            name="password"
            type="password"
            required
          />
          <FieldDescription>
            رمز عبور باید حداقل ۸ کاراکتر باشد.
          </FieldDescription>
        </Field>
        <Field className='gap-2'>
          <FieldLabel htmlFor="confirmPassword">تأیید رمز عبور</FieldLabel>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            required
          />
          <FieldDescription>لطفاً رمز عبور خود را تأیید کنید.</FieldDescription>
        </Field>
        <Field>
          <Button type="submit">ایجاد حساب کاربری</Button>
        </Field>
        <FieldSeparator>یا ادامه با</FieldSeparator>
        <Field>
          <Button 
            variant="outline" 
            type="button"
            onClick={() => googleLoginAction()}
          >
            <Image src="/icons/google.svg" alt="Google Logo" width={16} height={16} className='size-4' />
            ثبت نام با گوگل
          </Button>
          <FieldDescription className="px-6 text-center">
            حساب کاربری دارید؟ <Link href="/login">ورود</Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}
