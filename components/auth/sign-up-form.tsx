'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { paths } from '@/paths'
import { userClient } from '@/lib/user/client'
import { userCreateSchema, type UserCreateValues } from '@/types/user'
import type { ApiErrorMessage } from '@/types/auth'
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

/** Formulaire d'inscription (compte développeur) — POST /v1/users. */
export default function SignUpForm() {
  const { lang } = useLanguage()
  const t = DICT[lang].auth
  usePageTitle(t.pageTitleSignUp)
  const router = useRouter()
  const [apiError, setApiError] = useState<ApiErrorMessage | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserCreateValues>({ resolver: zodResolver(userCreateSchema) })

  /** Crée le compte puis redirige vers la connexion. */
  const onSubmit = async (values: UserCreateValues) => {
    setApiError(null)
    setIsSubmitting(true)
    const { error } = await userClient.register(values)
    setIsSubmitting(false)
    if (error) {
      setApiError(error)
      return
    }
    router.push(`${paths.auth.signIn}?created=1`)
  }

  return (
    <AuthShell>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div style={titleStyle}>{t.signUpTitle}</div>
        <div style={subtitleStyle}>{t.signUpSubtitle}</div>

        {apiError && <div style={apiErrorStyle}>{apiError[lang]}</div>}

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label style={labelStyle}>{t.firstName}</label>
            <input type="text" placeholder="Ada" style={inputStyle} {...register('first_name')} />
            {errors.first_name && <div style={errorTextStyle}>{t.errors.required}</div>}
          </div>
          <div className="flex-1">
            <label style={labelStyle}>{t.lastName}</label>
            <input type="text" placeholder="Lovelace" style={inputStyle} {...register('last_name')} />
            {errors.last_name && <div style={errorTextStyle}>{t.errors.required}</div>}
          </div>
        </div>

        <label style={{ ...labelStyle, marginTop: '16px' }}>{t.email}</label>
        <input type="email" placeholder="dev@acme.com" style={inputStyle} {...register('email')} />
        {errors.email && <div style={errorTextStyle}>{t.errors.invalidEmail}</div>}

        <label style={{ ...labelStyle, marginTop: '16px' }}>{t.password}</label>
        <PasswordInput
          placeholder="••••••••"
          showLabel={t.showPassword}
          hideLabel={t.hidePassword}
          {...register('password')}
        />
        {errors.password && <div style={errorTextStyle}>{t.errors.passwordMin}</div>}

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
          {isSubmitting ? <ButtonSpinner /> : t.signUpCta}
        </button>

        <div style={footNoteStyle}>
          {t.hasAccount}{' '}
          <Link href={paths.auth.signIn} style={linkStyle}>
            {t.signInLink}
          </Link>
        </div>
      </form>
    </AuthShell>
  )
}
