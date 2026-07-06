import type { Metadata } from 'next'
import { Suspense } from 'react'
import VerifyOtpForm from '@/components/auth/verify-otp-form'

export const metadata: Metadata = {
  title: 'Vérification OTP — Step',
}

/** Page de vérification OTP — server component pur, la logique vit dans `VerifyOtpForm`. */
export default function VerifyOtpPage() {
  return (
    <Suspense>
      <VerifyOtpForm />
    </Suspense>
  )
}