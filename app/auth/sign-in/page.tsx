import type { Metadata } from 'next'
import { Suspense } from 'react'
import SignInForm from '@/components/auth/sign-in-form'

export const metadata: Metadata = {
  title: 'Connexion — Step',
}

/** Page de connexion — server component pur, la logique vit dans `SignInForm`. */
export default function SignInPage() {
  return (
    <Suspense>
      <SignInForm />
    </Suspense>
  )
}