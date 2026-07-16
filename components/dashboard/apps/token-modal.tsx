'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { useUser } from '@/contexts/auth/user-context'
import { CheckCircleIcon, CopyIcon, CheckIcon } from '@phosphor-icons/react'

/** Props for {@link TokenModal}. */
export interface TokenModalProps {
  /** Modal stays open as long as `token` is non-null. */
  token: string | null
  title: string
  body: string
  tokenLabel: string
  copyLabel: string
  continueLabel: string
  onContinue: () => void
}

/**
 * Modal showing a secret token in plaintext exactly once (app creation or token rotation),
 * with a copy button. Only closes via the "Continue" button (`onContinue`).
 */
export function TokenModal({ token, title, body, tokenLabel, copyLabel, continueLabel, onContinue }: TokenModalProps) {
  const [copied, setCopied] = useState(false)
  const { user } = useUser()
  const primaryBtnClass = user?.is_admin === true ? 'btn-primary-admin' : 'btn-primary'

  /** Copies the token to the clipboard and shows a temporary "copied" confirmation. */
  const handleCopy = async () => {
    if (!token) return
    await navigator.clipboard.writeText(token)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog open={!!token} onOpenChange={() => {}}>
      <DialogContent>
        <CheckCircleIcon size={36} weight="fill" color="var(--step-status-success)" />
        <DialogTitle style={{ fontSize: '18px', fontWeight: 700, color: 'var(--step-text-primary)', marginTop: '14px' }}>
          {title}
        </DialogTitle>
        <DialogDescription style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', marginTop: '6px' }}>
          {body}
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
          {tokenLabel}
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
            {token}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copyLabel}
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
          onClick={onContinue}
          className={primaryBtnClass}
          style={{
            width: '100%',
            padding: '14px',
            fontSize: '15px',
            border: 'none',
            marginTop: '24px',
            cursor: 'pointer',
          }}
        >
          {continueLabel}
        </button>
      </DialogContent>
    </Dialog>
  )
}
