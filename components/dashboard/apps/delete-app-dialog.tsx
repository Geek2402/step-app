'use client'

import { useEffect, useRef, useState } from 'react'
import { appsClient } from '@/lib/apps/client'
import type { App } from '@/types/app'
import type { ApiErrorMessage } from '@/types/auth'
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import ButtonSpinner from '@/components/auth/button-spinner'
import { CheckCircleIcon, XCircleIcon } from '@phosphor-icons/react'

/** Lifecycle state of the delete confirmation dialog. */
type DeleteStatus = 'confirm' | 'submitting' | 'success' | 'error'

export interface DeleteAppDialogProps {
  /** App to delete — the modal stays open as long as this value is non-null. */
  app: App | null
  lang: 'fr' | 'en'
  title: string
  bodyPrefix: string
  warning: string
  cancelLabel: string
  confirmLabel: string
  submittingLabel: string
  successLabel: string
  /** Called when the user cancels (button, outside click, Escape) — only possible before confirmation. */
  onCancel: () => void
  /** Called 800ms after a success or error, to close the modal and refresh the list. */
  onDeleted: () => void
}

/**
 * Confirmation modal for deleting an app — handles the
 * `DELETE /v1/apps/{id}` call itself and displays the result (success/error) before closing.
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
  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  /** Cancels the dialog, only allowed while still in the confirmation step. */
  const handleCancel = () => {
    if (status !== 'confirm') return
    onCancel()
  }

  /** Submits the delete request and transitions the dialog to success/error before closing. */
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
