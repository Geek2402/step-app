'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { paths } from '@/paths'
import { appsClient } from '@/lib/apps/client'
import { useUser } from '@/contexts/auth/user-context'
import { appUpdateSchema, type AppUpdateValues } from '@/types/app'
import type { ApiErrorMessage } from '@/types/auth'
import ButtonSpinner from '@/components/auth/button-spinner'
import { labelStyle, errorTextStyle } from './app-form-styles'

/** Props for {@link AppUpdateForm}. */
export interface AppUpdateFormProps {
  id: string
}

/**
 * Form for updating an app (`PATCH /v1/apps/{id}`), pre-filled with its current info.
 * Locked to the owner — an admin landing here for another developer's app is
 * redirected to `/dashboard/apps`.
 */
export default function AppUpdateForm({ id }: AppUpdateFormProps) {
  const { lang } = useLanguage()
  const t = DICT[lang].dev
  const router = useRouter()
  const { user } = useUser()
  const primaryBtnClass = user?.is_admin === true ? 'btn-primary-admin' : 'btn-primary'

  const [isLoading, setIsLoading] = useState(true)
  const [apiError, setApiError] = useState<ApiErrorMessage | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AppUpdateValues>({ resolver: zodResolver(appUpdateSchema) })

  useEffect(() => {
    if (!user) return
    let cancelled = false
    appsClient.get(id).then(({ data, notFound }) => {
      if (cancelled) return
      if (notFound || (data && data.owner_id !== user.id)) {
        router.replace(paths.dashboard.apps)
        return
      }
      if (data) {
        reset({ name: data.name, frontend_url: data.frontend_url ?? '' })
      }
      setIsLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [id, router, reset, user])

  /** Updates the app then returns to its settings page. */
  const onSubmit = async (values: AppUpdateValues) => {
    setApiError(null)
    setIsSubmitting(true)
    const { error } = await appsClient.update(id, {
      name: values.name,
      frontend_url: values.frontend_url || undefined,
    })
    setIsSubmitting(false)
    if (error) {
      setApiError(error)
      return
    }
    router.push(paths.dashboard.appDetails(id))
  }

  if (isLoading) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center', fontSize: '14px', color: 'var(--step-text-muted)' }}>
        {t.loadingApps}
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '560px' }}>
      <Link
        href={paths.dashboard.appDetails(id)}
        style={{
          display: 'inline-block',
          fontSize: '13.5px',
          fontWeight: 500,
          color: 'var(--step-text-secondary)',
          textDecoration: 'none',
          marginBottom: '20px',
        }}
      >
        {t.backToAppSettings}
      </Link>

      <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--step-text-primary-strong)', marginBottom: '6px' }}>
        {t.updateAppTitle}
      </div>
      <div style={{ fontSize: '14px', color: 'var(--step-text-tertiary)', marginBottom: '28px' }}>
        {t.updateAppSubtitle}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="step-card">
        {apiError && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-error)', marginBottom: '20px' }}>
            {apiError[lang]}
          </div>
        )}

        <label style={labelStyle}>{t.appNameLabel}</label>
        <input type="text" placeholder="Acme Web" className="step-input" style={{ width: '100%' }} {...register('name')} />
        {errors.name && <div style={errorTextStyle}>{t.errors.required}</div>}

        <label style={{ ...labelStyle, marginTop: '16px' }}>
          {t.frontendUrlLabel} <span style={{ color: 'var(--step-text-faint)' }}>{t.frontendUrlOptional}</span>
        </label>
        <input
          type="text"
          placeholder="https://acme.com"
          className="step-input"
          style={{ width: '100%' }}
          {...register('frontend_url')}
        />
        {errors.frontend_url && <div style={errorTextStyle}>{t.errors.invalidUrl}</div>}

        <button
          type="submit"
          className={primaryBtnClass}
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
