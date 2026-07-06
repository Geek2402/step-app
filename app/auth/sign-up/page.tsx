import type { Metadata } from 'next'
import SignUpForm from '@/components/auth/sign-up-form'

export const metadata: Metadata = {
  title: 'Créer un compte — Step',
}

/** Page d'inscription — server component pur, la logique vit dans `SignUpForm`. */
export default function SignUpPage() {
  return <SignUpForm />
}
