'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLanguage } from '@/app/providers'
import { useUser } from '@/contexts/auth/user-context'
import { DICT } from '@/lib/dictionaries/dictionary'
import { paths } from '@/paths'
import { appsClient } from '@/lib/apps/client'
import { appCreateSchema, type AppCreateValues, type AppCreated } from '@/types/app'
import type { ApiErrorMessage } from '@/types/auth'
import ButtonSpinner from '@/components/auth/button-spinner'
import { TokenModal } from './token-modal'
import { labelStyle, errorTextStyle } from './app-form-styles'

/** Formulaire de création d'une app (`POST /v1/apps`), suivi d'une modale affichant le token en clair une seule fois. */
export default function CreateApp() {
  const { lang } = useLanguage()
  const { user } = useUser()
  const t = DICT[lang].dev
  const router = useRouter()
  const primaryBtnClass = user?.is_admin === true ? 'btn-primary-admin' : 'btn-primary'

  const [apiError, setApiError] = useState<ApiErrorMessage | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [createdApp, setCreatedApp] = useState<AppCreated | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AppCreateValues>({ resolver: zodResolver(appCreateSchema) })

  /** Crée l'app et ouvre la modale de succès contenant son token. */
  const onSubmit = async (values: AppCreateValues) => {
    setApiError(null)
    setIsSubmitting(true)
    const { data, error } = await appsClient.create({
      name: values.name,
      frontend_url: values.frontend_url || undefined,
    })
    setIsSubmitting(false)
    if (error) {
      setApiError(error)
      return
    }
    if (data) {
      setCreatedApp(data)
    }
  }

  return (
    <div style={{ maxWidth: '560px' }}>
      <Link
        href={paths.dashboard.apps}
        style={{
          display: 'inline-block',
          fontSize: '13.5px',
          fontWeight: 500,
          color: 'var(--step-text-secondary)',
          textDecoration: 'none',
          marginBottom: '20px',
        }}
      >
        {t.backToApps}
      </Link>

      <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--step-text-primary-strong)', marginBottom: '6px' }}>
        {t.createAppTitle}
      </div>
      <div style={{ fontSize: '14px', color: 'var(--step-text-tertiary)', marginBottom: '28px' }}>
        {t.createAppSubtitle}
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
          {isSubmitting ? <ButtonSpinner /> : t.createAppCta}
        </button>
      </form>

      <TokenModal
        token={createdApp?.token ?? null}
        title={t.tokenModalTitle}
        body={t.tokenModalBody}
        tokenLabel={t.tokenLabel}
        copyLabel={t.copyToken}
        continueLabel={t.continueCta}
        onContinue={() => router.push(paths.dashboard.apps)}
      />
    </div>
  )
}