import { Suspense } from 'react'
import ResetPasswordForm from '@/components/auth/reset-password-form'

/** Reset password page — pure server component, logic lives in `ResetPasswordForm`. */
export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  )
}