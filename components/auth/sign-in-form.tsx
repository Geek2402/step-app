'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { paths } from '@/paths'
import { authClient } from '@/lib/auth/client'
import { loginRequestSchema, type LoginRequestValues, type ApiErrorMessage } from '@/types/auth'
import { usePageTitle } from '@/hooks/use-page-title'
import AuthShell from '@/components/auth/auth-shell'
import PasswordInput from '@/components/auth/password-input'
import ButtonSpinner from '@/components/auth/button-spinner'
import {
  inputStyle,
  ctaStyle,
  labelStyle,
  errorTextStyle,
  apiErrorStyle,
  titleStyle,
  subtitleStyle,
  footNoteStyle,
  linkStyle,
} from '@/components/auth/auth-styles'

/** Formulaire de connexion (étape 1/2) — email + mot de passe, déclenche l'envoi d'un OTP. */
export default function SignInForm() {
  const { lang } = useLanguage()
  const t = DICT[lang].auth
  usePageTitle(t.pageTitleSignIn)
  const router = useRouter()
  const searchParams = useSearchParams()
  const justCreated = searchParams.get('created') === '1'
  const justReset = searchParams.get('reset') === '1'
  const justSent = searchParams.get('sent') === '1'
  const redirect = searchParams.get('redirect')
  const [apiError, setApiError] = useState<ApiErrorMessage | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequestValues>({ resolver: zodResolver(loginRequestSchema) })

  /** Soumet email + mot de passe puis redirige vers la page de vérification OTP. */
  const onSubmit = async (values: LoginRequestValues) => {
    setApiError(null)
    setIsSubmitting(true)
    const { error } = await authClient.login(values)
    setIsSubmitting(false)
    if (error) {
      setApiError(error)
      return
    }
    const otpUrl = new URL(paths.auth.verifyOtp, window.location.origin)
    otpUrl.searchParams.set('email', values.email)
    if (redirect) otpUrl.searchParams.set('redirect', redirect)
    router.push(`${otpUrl.pathname}${otpUrl.search}`)
  }

  return (
    <AuthShell>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div style={titleStyle}>{t.signInTitle}</div>
        <div style={subtitleStyle}>{t.signInSubtitle}</div>

        {apiError && <div style={apiErrorStyle}>{apiError[lang]}</div>}
        {justCreated && !apiError && (
          <div style={{ ...apiErrorStyle, color: 'var(--step-status-success)' }}>{t.signUpSuccess}</div>
        )}
        {justReset && !apiError && (
          <div style={{ ...apiErrorStyle, color: 'var(--step-status-success)' }}>{t.resetPasswordSuccess}</div>
        )}
        {justSent && !apiError && (
          <div style={{ ...apiErrorStyle, color: 'var(--step-status-success)' }}>{t.forgotPasswordSent}</div>
        )}

        <label style={labelStyle}>{t.email}</label>
        <input type="email" placeholder="dev@acme.com" style={inputStyle} {...register('email')} />
        {errors.email && <div style={errorTextStyle}>{t.errors.invalidEmail}</div>}

        <label style={{ ...labelStyle, marginTop: '20px' }}>{t.password}</label>
        <PasswordInput
          placeholder="••••••••"
          showLabel={t.showPassword}
          hideLabel={t.hidePassword}
          {...register('password')}
        />
        {errors.password && <div style={errorTextStyle}>{t.errors.required}</div>}

        <div style={{ textAlign: 'right', marginTop: '10px', marginBottom: '20px' }}>
          <Link href={paths.auth.forgotPassword} style={{ ...linkStyle, fontSize: '13px' }}>
            {t.forgotPasswordLink}
          </Link>
        </div>

        <button
          type="submit"
          style={{ ...ctaStyle, opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
          disabled={isSubmitting}
        >
          {isSubmitting ? <ButtonSpinner /> : t.signInCta}
        </button>

        <div style={footNoteStyle}>
          {t.noAccount}{' '}
          <Link href={paths.auth.signUp} style={linkStyle}>
            {t.signUpLink}
          </Link>
        </div>
      </form>
    </AuthShell>
  )
}
