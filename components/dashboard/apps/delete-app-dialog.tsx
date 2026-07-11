'use client'

import { useEffect, useRef, useState } from 'react'
import { appsClient } from '@/lib/apps/client'
import type { App } from '@/types/app'
import type { ApiErrorMessage } from '@/types/auth'
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import ButtonSpinner from '@/components/auth/button-spinner'
import { CheckCircleIcon, XCircleIcon } from '@phosphor-icons/react'

type DeleteStatus = 'confirm' | 'submitting' | 'success' | 'error'

export interface DeleteAppDialogProps {
  /** App à supprimer — la modale est ouverte tant que cette valeur est non nulle. */
  app: App | null
  lang: 'fr' | 'en'
  title: string
  bodyPrefix: string
  warning: string
  cancelLabel: string
  confirmLabel: string
  submittingLabel: string
  successLabel: string
  /** Appelé quand l'utilisateur annule (bouton, clic extérieur, Échap) — uniquement possible avant confirmation. */
  onCancel: () => void
  /** Appelé 800ms après un succès ou une erreur, pour fermer la modale et rafraîchir la liste. */
  onDeleted: () => void
}

/**
 * Modale de confirmation de suppression d'une app — gère elle-même l'appel
 * `DELETE /v1/apps/{id}` et l'affichage du résultat (succès/erreur) avant de se refermer.
 */
export function DeleteAppDialog({
  app,
  lang,
  title,
  bodyPrefix,
  warning,
  cancelLabel,
  confirmLabel,
  submittingLabel,
  successLabel,
  onCancel,
  onDeleted,
}: DeleteAppDialogProps) {
  const [status, setStatus] = useState<DeleteStatus>('confirm')
  const [error, setError] = useState<ApiErrorMessage | null>(null)

  const mountedRef = useRef(true)
  useEffect(() => () => {
    mountedRef.current = false
  }, [])

  useEffect(() => {
    if (app) {
      setStatus('confirm')
      setError(null)
    }
  }, [app])

  const handleCancel = () => {
    if (status !== 'confirm') return
    onCancel()
  }

  const handleConfirm = async () => {
    if (!app) return
    setStatus('submitting')
    const { error: apiError } = await appsClient.delete(app.id)
    if (!mountedRef.current) return
    if (apiError) {
      setError(apiError)
      setStatus('error')
    } else {
      setStatus('success')
    }
    setTimeout(() => {
      if (!mountedRef.current) return
      onDeleted()
    }, 800)
  }

  return (
    <Dialog open={!!app} onOpenChange={(open) => !open && handleCancel()}>
      <DialogContent preventClose={status !== 'confirm'}>
        {status === 'confirm' && (
          <>
            <DialogTitle style={{ fontSize: '18px', fontWeight: 700, color: 'var(--step-text-primary)' }}>
              {title}
            </DialogTitle>
            <DialogDescription style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', marginTop: '8px' }}>
              {bodyPrefix} <strong style={{ color: 'var(--step-text-primary)' }}>{app?.name}</strong> ? {warning}
            </DialogDescription>

            <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
              <button
                type="button"
                onClick={handleCancel}
                style={{
                  flex: 1,
                  padding: '12px',
                  fontSize: '14px',
                  fontWeight: 600,
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--step-border-strong)',
                  color: 'var(--step-text-secondary)',
                  background: 'transparent',
                  cursor: 'pointer',
                }}
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                style={{
                  flex: 1,
                  padding: '12px',
                  fontSize: '14px',
                  fontWeight: 600,
                  borderRadius: 'var(--radius-lg)',
                  border: 'none',
                  color: 'var(--step-bg-base)',
                  background: 'var(--step-status-error)',
                  cursor: 'pointer',
                }}
              >
                {confirmLabel}
              </button>
            </div>
          </>
        )}

        {status === 'submitting' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px', padding: '12px 0' }}>
            <ButtonSpinner />
            <div style={{ fontSize: '14px', color: 'var(--step-text-secondary)' }}>{submittingLabel}</div>
          </div>
        )}

        {status === 'success' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px', padding: '12px 0' }}>
            <CheckCircleIcon size={32} weight="fill" color="var(--step-status-success)" />
            <div style={{ fontSize: '14px', color: 'var(--step-text-primary)' }}>{successLabel}</div>
          </div>
        )}

        {status === 'error' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px', padding: '12px 0' }}>
            <XCircleIcon size={32} weight="fill" color="var(--step-status-error)" />
            <div style={{ fontSize: '14px', color: 'var(--step-text-primary)', textAlign: 'center' }}>
              {error?.[lang]}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
