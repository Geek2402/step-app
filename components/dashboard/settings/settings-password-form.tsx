'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { useUser } from '@/contexts/auth/user-context'
import { userClient } from '@/lib/user/client'
import { userPasswordUpdateSchema, type UserPasswordUpdateValues } from '@/types/user'
import type { ApiErrorMessage } from '@/types/auth'
import ButtonSpinner from '@/components/auth/button-spinner'
import PasswordInput from '@/components/ui/password-input'
import { accentButtonClass } from '@/lib/ui/accent'

/** "Password" form on `/dashboard/settings` — PATCH /v1/users/{id} with `password` only. */
export function SettingsPasswordForm() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev
  const tAuth = DICT[lang].auth
  const { user } = useUser()
  const accent = user?.is_admin === true ? 'admin' : 'dev'

  const [apiError, setApiError] = useState<ApiErrorMessage | null>(null)
  const [success, setSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserPasswordUpdateValues>({ resolver: zodResolver(userPasswordUpdateSchema) })

  if (!user) return null

  /** Submits the new password to the backend and resets the form on success. */
  const onSubmit = async (values: UserPasswordUpdateValues) => {
    setApiError(null)
    setSuccess(false)
    setIsSubmitting(true)
    const { error } = await userClient.update(user.id, { password: values.password })
    setIsSubmitting(false)
    if (error) {
      setApiError(error)
      return
    }
    setSuccess(true)
    reset()
  }

  return (
    <div>
      <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--step-text-primary)', marginBottom: '4px' }}>
        {t.settingsPasswordTitle}
      </div>
      <div style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', marginBottom: '20px' }}>
        {t.settingsPasswordSubtitle}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="step-card" style={{ maxWidth: '480px' }}>
        {apiError && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-error)', marginBottom: '20px' }}>{apiError[lang]}</div>
        )}
        {success && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-success)', marginBottom: '20px' }}>
            {t.settingsPasswordSuccess}
          </div>
        )}

        <label style={{ fontSize: '13px', color: 'var(--step-text-secondary)', display: 'block', marginBottom: '8px' }}>
          {tAuth.newPassword}
        </label>
        <PasswordInput showLabel={tAuth.showPassword} hideLabel={tAuth.hidePassword} {...register('password')} />
        {errors.password && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-error)', marginTop: '6px' }}>{tAuth.errors.passwordMin}</div>
        )}

        <label style={{ fontSize: '13px', color: 'var(--step-text-secondary)', display: 'block', marginBottom: '8px', marginTop: '16px' }}>
          {tAuth.confirmPassword}
        </label>
        <PasswordInput showLabel={tAuth.showPassword} hideLabel={tAuth.hidePassword} {...register('confirmPassword')} />
        {errors.confirmPassword && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-error)', marginTop: '6px' }}>
            {errors.confirmPassword.message === 'passwordMismatch' ? tAuth.errors.passwordMismatch : tAuth.errors.passwordMin}
          </div>
        )}

        <button
          type="submit"
          className={accentButtonClass(accent)}
          style={{
            width: '100%',
            padding: '14px',
            fontSize: '15px',
            border: 'none',
            marginTop: '20px',
            opacity: isSubmitting ? 0.7 : 1,
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
          }}
          disabled={isSubmitting}
        >
          {isSubmitting ? <ButtonSpinner /> : t.saveChangesCta}
        </button>
      </form>
    </div>
  )
}
