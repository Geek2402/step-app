'use client'

import type { EndUser } from '@/types/end-user'
import { CopyIcon, CheckIcon } from '@phosphor-icons/react'

/** Shared CSS Grid column template for the end-users table header and rows. */
export const END_USERS_GRID_COLUMNS = '1.3fr 1.6fr 1fr 1fr 0.8fr'

/** Props for {@link EndUserRow}. */
export interface EndUserRowProps {
  endUser: EndUser
  statusText: string
  firstSeenText: string
  lastActiveText: string
  copyEmailLabel: string
  isEmailCopied: boolean
  onCopyEmail: (endUser: EndUser) => void
}

/** Row of an end-user in the table — name and email truncated if too long. */
export function EndUserRow({
  endUser,
  statusText,
  firstSeenText,
  lastActiveText,
  copyEmailLabel,
  isEmailCopied,
  onCopyEmail,
}: EndUserRowProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: END_USERS_GRID_COLUMNS,
        padding: '15px 4px',
        fontSize: '13.5px',
        color: 'var(--step-text-secondary)',
        borderBottom: '1px solid var(--step-border-subtle)',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      <div
        title={`${endUser.first_name} ${endUser.last_name}`}
        style={{
          color: 'var(--step-text-primary)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          minWidth: 0,
        }}
      >
        {endUser.first_name} {endUser.last_name}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
        <div
          title={endUser.email}
          style={{
            fontFamily: 'var(--font-jetbrains-mono)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            minWidth: 0,
          }}
        >
          {endUser.email}
        </div>
        <button
          type="button"
          aria-label={copyEmailLabel}
          onClick={() => onCopyEmail(endUser)}
          style={{
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '24px',
            height: '24px',
            borderRadius: 'var(--radius-sm)',
            border: 'none',
            background: 'transparent',
            color: isEmailCopied ? 'var(--step-status-success)' : 'var(--step-text-faint)',
            cursor: 'pointer',
          }}
        >
          {isEmailCopied ? <CheckIcon size={13} weight="bold" /> : <CopyIcon size={13} />}
        </button>
      </div>

      <div style={{ color: 'var(--step-text-tertiary)' }}>{firstSeenText}</div>
      <div style={{ color: 'var(--step-text-tertiary)' }}>{lastActiveText}</div>
      <div
        style={{
          fontWeight: 600,
          color: endUser.is_active ? 'var(--step-status-success)' : 'var(--step-status-error)',
        }}
      >
        {statusText}
      </div>
    </div>
  )
}
