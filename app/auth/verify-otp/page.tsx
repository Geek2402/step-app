import { Suspense } from 'react'
import VerifyOtpForm from '@/components/auth/verify-otp-form'

/** OTP verification page — pure server component, logic lives in `VerifyOtpForm`. */
export default function VerifyOtpPage() {
  return (
    <Suspense>
      <VerifyOtpForm />
    </Suspense>
  )
}