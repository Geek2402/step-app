import type { Metadata } from 'next'
import { Suspense } from 'react'
import ResetPasswordForm from '@/components/auth/reset-password-form'

export const metadata: Metadata = {
  title: 'Réinitialiser le mot de passe — Step',
}

/** Page de réinitialisation — server component pur, la logique vit dans `ResetPasswordForm`. */
export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  )
}
