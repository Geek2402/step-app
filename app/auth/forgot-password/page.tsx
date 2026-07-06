import type { Metadata } from 'next'
import ForgotPasswordForm from '@/components/auth/forgot-password-form'

export const metadata: Metadata = {
  title: 'Mot de passe oublié — Step',
}

/** Page de demande de réinitialisation — server component pur, la logique vit dans `ForgotPasswordForm`. */
export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />
}
