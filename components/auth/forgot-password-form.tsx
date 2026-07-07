'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { paths } from '@/paths'
import { authClient } from '@/lib/auth/client'
import { forgotPasswordRequestSchema, type ForgotPasswordRequestValues, type ApiErrorMessage } from '@/types/auth'
import { usePageTitle } from '@/hooks/use-page-title'
import AuthShell from '@/components/auth/auth-shell'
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

/** Formulaire de demande de réinitialisation de mot de passe. */
export default function ForgotPasswordForm() {
  const { lang } = useLanguage()
  const t = DICT[lang].auth
  usePageTitle(t.pageTitleForgotPassword)
  const router = useRouter()
  const [apiError, setApiError] = useState<ApiErrorMessage | null>(null)
  const [sent, setSent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordRequestValues>({ resolver: zodResolver(forgotPasswordRequestSchema) })

  /** Envoie l'email de réinitialisation puis redirige vers la connexion. */
  const onSubmit = async (values: ForgotPasswordRequestValues) => {
    setApiError(null)
    setIsSubmitting(true)
    const { error } = await authClient.forgotPassword(values)
    if (error) {
      setIsSubmitting(false)
      setApiError(error)
      return
    }
    setSent(true)
    setTimeout(() => router.push(`${paths.auth.signIn}?sent=1`), 500)
  }

  return (
    <AuthShell>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div style={titleStyle}>{t.forgotPasswordTitle}</div>
        <div style={subtitleStyle}>{t.forgotPasswordSubtitle}</div>

        {apiError && <div style={apiErrorStyle}>{apiError[lang]}</div>}
        {sent && <div style={{ ...apiErrorStyle, color: 'var(--step-status-success)' }}>{t.forgotPasswordSent}</div>}

        <label style={labelStyle}>{t.email}</label>
        <input type="email" placeholder="dev@acme.com" style={inputStyle} {...register('email')} />
        {errors.email && <div style={errorTextStyle}>{t.errors.invalidEmail}</div>}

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
          {isSubmitting ? <ButtonSpinner /> : t.sendResetLink}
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
