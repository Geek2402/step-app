import { Suspense } from 'react'
import SignInForm from '@/components/auth/sign-in-form'

/** Sign-in page — pure server component, the logic lives in `SignInForm`. */
export default function SignInPage() {
  return (
    <Suspense>
      <SignInForm />
    </Suspense>
  )
}