'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { paths } from '@/paths'
import { appsClient } from '@/lib/apps/client'
import { useUser } from '@/contexts/auth/user-context'
import type { App, AppCreated } from '@/types/app'
import type { ApiErrorMessage } from '@/types/auth'
import { getAppIconAccent } from './app-icon-accent'
import { DeleteAppDialog } from './delete-app-dialog'
import { TokenModal } from './token-modal'
import ButtonSpinner from '@/components/auth/button-spinner'

/** Props for {@link AppSettings}. */
export interface AppSettingsProps {
  id: string
}

/**
 * App settings page — info, activation, token rotation, editing, and deletion.
 * Locked to the owner: an admin who navigates directly to another developer's app
 * is redirected to `/dashboard/apps` (the admin "All apps" view only allows disabling).
 */
export default function AppSettings({ id }: AppSettingsProps) {
  const { lang } = useLanguage()
  const t = DICT[lang].dev
  const router = useRouter()
  const { user } = useUser()
  const primaryBtnClass = user?.is_admin === true ? 'btn-primary-admin' : 'btn-primary'

  const [app, setApp] = useState<App | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const [isToggling, setIsToggling] = useState(false)
  const [toggleError, setToggleError] = useState<ApiErrorMessage | null>(null)

  const [isRotating, setIsRotating] = useState(false)
  const [rotateError, setRotateError] = useState<ApiErrorMessage | null>(null)
  const [rotatedToken, setRotatedToken] = useState<AppCreated | null>(null)

  const [deleteTarget, setDeleteTarget] = useState<App | null>(null)

  useEffect(() => {
    if (!user) return
    let cancelled = false
    appsClient.get(id).then(({ data, notFound }) => {
      if (cancelled) return
      if (notFound || (data && data.owner_id !== user.id)) {
        router.replace(paths.dashboard.apps)
        return
      }
      if (data) setApp(data)
      setIsLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [id, router, user])

  /** Toggles the app between active/inactive. */
  const handleToggleActive = async () => {
    if (!app) return
    setIsToggling(true)
    setToggleError(null)
    const { data, error } = app.is_active ? await appsClient.deactivate(app.id) : await appsClient.activate(app.id)
    setIsToggling(false)
    if (error) {
      setToggleError(error)
      return
    }
    if (data) setApp(data)
  }

  /** Regenerates the secret token and opens the success modal. */
  const handleRotateToken = async () => {
    if (!app) return
    setIsRotating(true)
    setRotateError(null)
    const { data, error } = await appsClient.rotateToken(app.id)
    setIsRotating(false)
    if (error) {
      setRotateError(error)
      return
    }
    if (data) {
      setApp(data)
      setRotatedToken(data)
    }
  }

  if (isLoading) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center', fontSize: '14px', color: 'var(--step-text-muted)' }}>
        {t.loadingApps}
      </div>
    )
  }

  if (!app) return null

  const accent = getAppIconAccent(app.name)
  const statusColor = app.is_active ? 'var(--step-status-success)' : 'var(--step-status-error)'
  const statusText = app.is_active ? t.statActif : t.statInactif
  const createdAt = new Date(app.created_at).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div style={{ maxWidth: '640px' }}>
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

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '6px' }}>
        <div
          style={{
            width: '44px',
            height: '44px',
            borderRadius: 'var(--radius-lg)',
            background: `color-mix(in oklch, ${accent} 28%, var(--step-bg-card))`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '17px',
            fontWeight: 700,
            color: accent,
            flexShrink: 0,
          }}
        >
          {app.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--step-text-primary-strong)' }}>{app.name}</div>
          <div style={{ fontSize: '13px', fontWeight: 600, color: statusColor, marginTop: '2px' }}>{statusText}</div>
        </div>
      </div>
      <div style={{ fontSize: '14px', color: 'var(--step-text-tertiary)', marginBottom: '28px' }}>
        {t.appSettingsSubtitle}
      </div>

      <div className="step-card" style={{ marginBottom: '20px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '18px',
          }}
        >
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--step-text-primary)' }}>{t.infoLabel}</div>
          <Link
            href={paths.dashboard.appUpdate(app.id)}
            className={primaryBtnClass}
            style={{ padding: '9px 16px', fontSize: '13.5px', textDecoration: 'none', display: 'inline-block' }}
          >
            {t.editAppCta}
          </Link>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <SettingsRow label={t.appNameLabel} value={app.name} />
          <SettingsRow label={t.tokenPrefixLabel} value={`${app.token_prefix}••••••••`} mono />
          <SettingsRow label={t.frontendUrlLabel} value={app.frontend_url || t.frontendUrlNotSet} />
          <SettingsRow label={t.createdAtLabel} value={createdAt} />
        </div>
      </div>

      <div className="step-card" style={{ marginBottom: '20px' }}>
        <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--step-text-primary)', marginBottom: '16px' }}>
          {t.actionsLabel}
        </div>

        {toggleError && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-error)', marginBottom: '14px' }}>
            {toggleError[lang]}
          </div>
        )}
        {rotateError && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-error)', marginBottom: '14px' }}>
            {rotateError[lang]}
          </div>
        )}

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleToggleActive}
            disabled={isToggling}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '10px 18px',
              fontSize: '13.5px',
              fontWeight: 600,
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--step-border-strong)',
              color: 'var(--step-text-secondary)',
              background: 'transparent',
              cursor: isToggling ? 'not-allowed' : 'pointer',
              opacity: isToggling ? 0.7 : 1,
            }}
          >
            {isToggling ? <ButtonSpinner /> : app.is_active ? t.deactivateCta : t.activateCta}
          </button>

          <button
            type="button"
            onClick={handleRotateToken}
            disabled={isRotating}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '10px 18px',
              fontSize: '13.5px',
              fontWeight: 600,
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--step-border-strong)',
              color: 'var(--step-text-secondary)',
              background: 'transparent',
              cursor: isRotating ? 'not-allowed' : 'pointer',
              opacity: isRotating ? 0.7 : 1,
            }}
          >
            {isRotating ? <ButtonSpinner /> : t.rotateTokenCta}
          </button>
        </div>
      </div>

      <div
        className="step-card"
        style={{ borderColor: 'color-mix(in oklch, var(--step-status-error) 35%, var(--step-border-default))' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)' }}>{t.deleteConfirmWarning}</div>
          <button
            type="button"
            onClick={() => setDeleteTarget(app)}
            style={{
              padding: '10px 18px',
              fontSize: '13.5px',
              fontWeight: 600,
              borderRadius: 'var(--radius-md)',
              border: 'none',
              color: 'var(--step-bg-base)',
              background: 'var(--step-status-error)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {t.deleteApp}
          </button>
        </div>
      </div>

      <DeleteAppDialog
        key={deleteTarget?.id ?? 'none'}
        app={deleteTarget}
        lang={lang}
        title={t.deleteConfirmTitle}
        bodyPrefix={t.deleteConfirmBody}
        warning={t.deleteConfirmWarning}
        cancelLabel={t.cancel}
        confirmLabel={t.confirmDelete}
        submittingLabel={t.deletingApp}
        successLabel={t.deleteSuccess}
        onCancel={() => setDeleteTarget(null)}
        onDeleted={() => router.push(paths.dashboard.apps)}
      />

      <TokenModal
        token={rotatedToken?.token ?? null}
        title={t.rotateTokenModalTitle}
        body={t.rotateTokenModalBody}
        tokenLabel={t.tokenLabel}
        copyLabel={t.copyToken}
        continueLabel={t.continueCta}
        onContinue={() => setRotatedToken(null)}
      />
    </div>
  )
}

/** Props for {@link SettingsRow}. */
interface SettingsRowProps {
  label: string
  value: string
  mono?: boolean
}

/** Read-only "label / value" row in the info card. */
function SettingsRow({ label, value, mono }: SettingsRowProps) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'baseline' }}>
      <div style={{ fontSize: '13px', color: 'var(--step-text-muted)', flexShrink: 0 }}>{label}</div>
      <div
        style={{
          fontSize: '13.5px',
          color: 'var(--step-text-primary)',
          fontFamily: mono ? 'var(--font-jetbrains-mono)' : undefined,
          textAlign: 'right',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {value}
      </div>
    </div>
  )
}
