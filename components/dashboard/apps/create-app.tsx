'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { paths } from '@/paths'
import { appsClient } from '@/lib/apps/client'
import { appCreateSchema, type AppCreateValues, type AppCreated } from '@/types/app'
import type { ApiErrorMessage } from '@/types/auth'
import ButtonSpinner from '@/components/auth/button-spinner'
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { CheckCircleIcon, CopyIcon, CheckIcon } from '@phosphor-icons/react'

const labelStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'var(--step-text-secondary)',
  display: 'block',
  marginBottom: '8px',
}

const errorTextStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'var(--step-status-error)',
  marginTop: '6px',
}

/** Formulaire de création d'une app (`POST /v1/apps`), suivi d'une modale affichant le token en clair une seule fois. */
export default function CreateApp() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev
  const router = useRouter()

  const [apiError, setApiError] = useState<ApiErrorMessage | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [createdApp, setCreatedApp] = useState<AppCreated | null>(null)
  const [copied, setCopied] = useState(false)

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

  /** Copie le token dans le presse-papiers et affiche une confirmation temporaire. */
  const handleCopy = async () => {
    if (!createdApp) return
    await navigator.clipboard.writeText(createdApp.token)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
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
          className="btn-primary"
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

      <Dialog open={!!createdApp} onOpenChange={() => {}}>
        <DialogContent>
          <CheckCircleIcon size={36} weight="fill" color="var(--step-status-success)" />
          <DialogTitle style={{ fontSize: '18px', fontWeight: 700, color: 'var(--step-text-primary)', marginTop: '14px' }}>
            {t.tokenModalTitle}
          </DialogTitle>
          <DialogDescription style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', marginTop: '6px' }}>
            {t.tokenModalBody}
          </DialogDescription>

          <div
            style={{
              fontSize: '12px',
              letterSpacing: '0.08em',
              color: 'var(--step-text-muted)',
              marginTop: '22px',
              marginBottom: '8px',
            }}
          >
            {t.tokenLabel}
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'var(--step-bg-input)',
              border: '1px solid var(--step-border-strong)',
              borderRadius: 'var(--radius-lg)',
              padding: '12px 14px',
            }}
          >
            <span
              style={{
                flex: 1,
                minWidth: 0,
                fontFamily: 'var(--font-jetbrains-mono)',
                fontSize: '13px',
                color: 'var(--step-accent-cyan)',
                wordBreak: 'break-all',
              }}
            >
              {createdApp?.token}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={t.copyToken}
              style={{
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '32px',
                height: '32px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--step-border-strong)',
                background: 'transparent',
                color: copied ? 'var(--step-status-success)' : 'var(--step-text-secondary)',
                cursor: 'pointer',
              }}
            >
              {copied ? <CheckIcon size={16} weight="bold" /> : <CopyIcon size={16} />}
            </button>
          </div>

          <button
            type="button"
            onClick={() => router.push(paths.dashboard.apps)}
            className="btn-primary"
            style={{
              width: '100%',
              padding: '14px',
              fontSize: '15px',
              border: 'none',
              marginTop: '24px',
              cursor: 'pointer',
            }}
          >
            {t.continueCta}
          </button>
        </DialogContent>
      </Dialog>
    </div>
  )
}
