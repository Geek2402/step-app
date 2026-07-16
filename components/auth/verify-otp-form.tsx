'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { paths } from '@/paths'
import { authClient } from '@/lib/auth/client'
import { verifyOtpRequestSchema, type VerifyOtpRequestValues, type ApiErrorMessage } from '@/types/auth'
import { usePageTitle } from '@/hooks/use-page-title'
import AuthShell from '@/components/auth/auth-shell'
import OtpInputs from '@/components/auth/otp-inputs'
import ButtonSpinner from '@/components/auth/button-spinner'
import {
  ctaStyle,
  labelStyle,
  errorTextStyle,
  apiErrorStyle,
  titleStyle,
  subtitleStyle,
  footNoteStyle,
  linkStyle,
} from '@/components/auth/auth-styles'

/** OTP verification form (step 2/2) — email (read-only) + 6-digit code. */
export default function VerifyOtpForm() {
  const { lang } = useLanguage()
  const t = DICT[lang].auth
  usePageTitle(t.pageTitleVerifyOtp)
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get('email') ?? ''
  const redirect = searchParams.get('redirect')
  const [apiError, setApiError] = useState<ApiErrorMessage | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyOtpRequestValues>({
    resolver: zodResolver(verifyOtpRequestSchema),
    defaultValues: { email, code: '' },
  })

  /**
   * Verifies the code then redirects to `redirect` (route originally requested before being
   * sent to authenticate) if present and safe, otherwise to the developer dashboard by default.
   */
  const onSubmit = async (values: VerifyOtpRequestValues) => {
    setApiError(null)
    setIsSubmitting(true)
    const { error } = await authClient.verifyOtp(values)
    if (error) {
      setIsSubmitting(false)
      setApiError(error)
      return
    }
    const isSafeRedirect = !!redirect && redirect.startsWith('/') && !redirect.startsWith('//')
    router.push(isSafeRedirect ? redirect! : paths.dashboard.overview)
  }

  return (
    <AuthShell>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div style={titleStyle}>{t.otpTitle}</div>
        <div style={subtitleStyle}>
          {t.otpSentTo}{' '}
          <span style={{ color: 'var(--step-text-secondary)', fontFamily: 'var(--font-jetbrains-mono)' }}>
            {email}
          </span>
        </div>

        {apiError && <div style={apiErrorStyle}>{apiError[lang]}</div>}

        <input type="hidden" {...register('email')} />

        <label style={labelStyle}>{t.otpCode}</label>
        <Controller
          name="code"
          control={control}
          render={({ field }) => (
            <OtpInputs
              digits={Array.from({ length: 6 }, (_, i) => field.value?.[i] ?? '')}
              onChange={(digits) => field.onChange(digits.join(''))}
            />
          )}
        />
        {errors.code && <div style={errorTextStyle}>{t.errors.otpLength}</div>}

        <button
          type="submit"
          style={{
            ...ctaStyle,
            marginTop: '20px',
            opacity: isSubmitting ? 0.7 : 1,
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
          }}
          disabled={isSubmitting}
        >
          {isSubmitting ? <ButtonSpinner /> : t.verify}
        </button>

        <div style={footNoteStyle}>
          <Link href={paths.auth.signIn} style={linkStyle}>
            {t.backToSignIn}
          </Link>
        </div>
      </form>
    </AuthShell>
  )
}
