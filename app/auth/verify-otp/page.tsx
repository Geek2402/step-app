import { Suspense } from 'react'
import VerifyOtpForm from '@/components/auth/verify-otp-form'

/** Page de vérification OTP — server component pur, la logique vit dans `VerifyOtpForm`. */
export default function VerifyOtpPage() {
  return (
    <Suspense>
      <VerifyOtpForm />
    </Suspense>
  )
}