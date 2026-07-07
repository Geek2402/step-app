'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { paths } from '@/paths'
import { authClient } from '@/lib/auth/client'
import { resetPasswordRequestSchema, type ApiErrorMessage } from '@/types/auth'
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

/** Schéma du formulaire — étend `ResetPasswordRequest` avec une confirmation de mot de passe. */
const resetPasswordFormSchema = resetPasswordRequestSchema
  .extend({ confirm_password: z.string().min(8) })
  .refine((data) => data.new_password === data.confirm_password, {
    path: ['confirm_password'],
    message: 'mismatch',
  })

type ResetPasswordFormValues = z.infer<typeof resetPasswordFormSchema>

/** Formulaire de réinitialisation de mot de passe — email + token lus depuis l'URL de l'email. */
export default function ResetPasswordForm() {
  const { lang } = useLanguage()
  const t = DICT[lang].auth
  usePageTitle(t.pageTitleResetPassword)
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get('email') ?? ''
  const token = searchParams.get('token') ?? ''
  const [apiError, setApiError] = useState<ApiErrorMessage | null>(null)
  const [success, setSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordFormSchema),
    defaultValues: { email, token, new_password: '', confirm_password: '' },
  })

  /** Applique le nouveau mot de passe puis redirige vers la connexion. */
  const onSubmit = async (values: ResetPasswordFormValues) => {
    setApiError(null)
    setIsSubmitting(true)
    const { error } = await authClient.resetPassword({
      email: values.email,
      token: values.token,
      new_password: values.new_password,
    })
    if (error) {
      setIsSubmitting(false)
      setApiError(error)
      return
    }
    setSuccess(true)
    setTimeout(() => router.push(`${paths.auth.signIn}?reset=1`), 500)
  }

  return (
    <AuthShell>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div style={titleStyle}>{t.resetPasswordTitle}</div>
        <div style={subtitleStyle}>{t.resetPasswordSubtitle}</div>

        {apiError && <div style={apiErrorStyle}>{apiError[lang]}</div>}
        {success && !apiError && (
          <div style={{ ...apiErrorStyle, color: 'var(--step-status-success)' }}>{t.resetPasswordSuccess}</div>
        )}

        <input type="hidden" {...register('email')} />
        <input type="hidden" {...register('token')} />

        <label style={labelStyle}>{t.newPassword}</label>
        <PasswordInput
          placeholder="••••••••"
          showLabel={t.showPassword}
          hideLabel={t.hidePassword}
          {...register('new_password')}
        />
        {errors.new_password && <div style={errorTextStyle}>{t.errors.passwordMin}</div>}

        <label style={{ ...labelStyle, marginTop: '16px' }}>{t.confirmPassword}</label>
        <PasswordInput
          placeholder="••••••••"
          showLabel={t.showPassword}
          hideLabel={t.hidePassword}
          {...register('confirm_password')}
        />
        {errors.confirm_password && <div style={errorTextStyle}>{t.errors.passwordMismatch}</div>}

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
          {isSubmitting ? <ButtonSpinner /> : t.resetPasswordCta}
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
