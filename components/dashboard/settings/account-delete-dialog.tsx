'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { userClient } from '@/lib/user/client'
import { useUser } from '@/contexts/auth/user-context'
import type { ApiErrorMessage } from '@/types/auth'
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import ButtonSpinner from '@/components/auth/button-spinner'
import { CheckCircleIcon, XCircleIcon } from '@phosphor-icons/react'

type DeleteStatus = 'confirm' | 'submitting' | 'success' | 'error'

export interface AccountDeleteDialogProps {
  open: boolean
  lang: 'fr' | 'en'
  title: string
  body: string
  warning: string
  cancelLabel: string
  confirmLabel: string
  submittingLabel: string
  successLabel: string
  /** Appelé quand l'utilisateur annule (bouton, clic extérieur, Échap) — uniquement possible avant confirmation. */
  onCancel: () => void
}

/**
 * Modale de confirmation de suppression du compte courant — gère elle-même l'appel
 * `DELETE /v1/users/{id}`. En cas de succès, appelle `refetch()` (qui, ne trouvant plus
 * d'utilisateur, nettoie le JWT et le cookie de session) puis `router.refresh()` pour laisser
 * `proxy.ts` rediriger vers `/auth/sign-in` au prochain rendu serveur.
 */
export function AccountDeleteDialog({
  open,
  lang,
  title,
  body,
  warning,
  cancelLabel,
  confirmLabel,
  submittingLabel,
  successLabel,
  onCancel,
}: AccountDeleteDialogProps) {
  const router = useRouter()
  const { user, refetch } = useUser()
  const [status, setStatus] = useState<DeleteStatus>('confirm')
  const [error, setError] = useState<ApiErrorMessage | null>(null)

  const mountedRef = useRef(true)
  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  const handleCancel = () => {
    if (status !== 'confirm') return
    onCancel()
  }

  const handleConfirm = async () => {
    if (!user) return
    setStatus('submitting')
    const { error: apiError } = await userClient.delete(user.id)
    if (!mountedRef.current) return
    if (apiError) {
      setError(apiError)
      setStatus('error')
      return
    }
    setStatus('success')
    setTimeout(async () => {
      if (!mountedRef.current) return
      await refetch()
      router.refresh()
    }, 800)
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !next && handleCancel()}>
      <DialogContent preventClose={status !== 'confirm'}>
        {status === 'confirm' && (
          <>
            <DialogTitle style={{ fontSize: '18px', fontWeight: 700, color: 'var(--step-text-primary)' }}>
              {title}
            </DialogTitle>
            <DialogDescription style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', marginTop: '8px' }}>
              {body} {warning}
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
