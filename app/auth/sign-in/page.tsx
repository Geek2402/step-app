import { Suspense } from 'react'
import SignInForm from '@/components/auth/sign-in-form'

/** Page de connexion — server component pur, la logique vit dans `SignInForm`. */
export default function SignInPage() {
  return (
    <Suspense>
      <SignInForm />
    </Suspense>
  )
}