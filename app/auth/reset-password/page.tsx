import { Suspense } from 'react'
import ResetPasswordForm from '@/components/auth/reset-password-form'

/** Page de réinitialisation — server component pur, la logique vit dans `ResetPasswordForm`. */
export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  )
}