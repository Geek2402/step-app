'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { useUser } from '@/contexts/auth/user-context'
import { userClient } from '@/lib/user/client'
import { userGeneralInfoSchema, type UserGeneralInfoValues } from '@/types/user'
import type { ApiErrorMessage } from '@/types/auth'
import ButtonSpinner from '@/components/auth/button-spinner'
import { accentButtonClass } from '@/lib/ui/accent'

/** "General information" form for `/dashboard/settings` — pre-filled, PATCH /v1/users/{id}. */
export function SettingsGeneralForm() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev
  const tAuth = DICT[lang].auth
  const { user, refetch } = useUser()
  const accent = user?.is_admin === true ? 'admin' : 'dev'

  const [apiError, setApiError] = useState<ApiErrorMessage | null>(null)
  const [success, setSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserGeneralInfoValues>({
    resolver: zodResolver(userGeneralInfoSchema),
    defaultValues: user ? { first_name: user.first_name, last_name: user.last_name, email: user.email } : undefined,
  })

  if (!user) return null

  /** Submits the updated general info to the backend and refreshes the current user on success. */
  const onSubmit = async (values: UserGeneralInfoValues) => {
    setApiError(null)
    setSuccess(false)
    setIsSubmitting(true)
    const { error } = await userClient.update(user.id, values)
    setIsSubmitting(false)
    if (error) {
      setApiError(error)
      return
    }
    setSuccess(true)
    await refetch()
  }

  return (
    <div>
      <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--step-text-primary)', marginBottom: '4px' }}>
        {t.settingsSectionGeneral}
      </div>
      <div style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', marginBottom: '20px' }}>
        {t.settingsGeneralSubtitle}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="step-card" style={{ maxWidth: '480px' }}>
        {apiError && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-error)', marginBottom: '20px' }}>{apiError[lang]}</div>
        )}
        {success && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-success)', marginBottom: '20px' }}>
            {t.settingsGeneralSuccess}
          </div>
        )}

        <label style={{ fontSize: '13px', color: 'var(--step-text-secondary)', display: 'block', marginBottom: '8px' }}>
          {tAuth.firstName}
        </label>
        <input type="text" className="step-input" style={{ width: '100%' }} {...register('first_name')} />
        {errors.first_name && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-error)', marginTop: '6px' }}>{tAuth.errors.required}</div>
        )}

        <label style={{ fontSize: '13px', color: 'var(--step-text-secondary)', display: 'block', marginBottom: '8px', marginTop: '16px' }}>
          {tAuth.lastName}
        </label>
        <input type="text" className="step-input" style={{ width: '100%' }} {...register('last_name')} />
        {errors.last_name && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-error)', marginTop: '6px' }}>{tAuth.errors.required}</div>
        )}

        <label style={{ fontSize: '13px', color: 'var(--step-text-secondary)', display: 'block', marginBottom: '8px', marginTop: '16px' }}>
          {tAuth.email}
        </label>
        <input type="email" className="step-input" style={{ width: '100%' }} {...register('email')} />
        {errors.email && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-error)', marginTop: '6px' }}>{tAuth.errors.invalidEmail}</div>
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
