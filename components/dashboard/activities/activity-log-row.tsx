'use client'

import { CopyIcon, CheckIcon } from '@phosphor-icons/react'
import type { AuditLog, AuditEventType } from '@/types/audit-log'

export const ACTIVITY_GRID_COLUMNS = '1.6fr 1.6fr 1fr'

/** Met en forme un `AuditEventType` brut ("user_login_success") en libellé lisible ("User Login Success"). */
export function formatEventType(eventType: AuditEventType): string {
  return eventType
    .split('_')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ')
}

/** Teinte sémantique d'un type d'évènement, dérivée de son nom (échec/refus vs succès vs neutre). */
function getEventToneColor(eventType: AuditEventType): string {
  if (/failed|denied|invalid|deleted/.test(eventType)) return 'var(--step-status-error)'
  if (/deactivated|demoted/.test(eventType)) return 'var(--step-status-warning)'
  if (/success|created|activated|registered|promoted|rotated/.test(eventType)) return 'var(--step-status-success)'
  return 'var(--step-text-secondary)'
}

export interface ActivityLogRowProps {
  log: AuditLog
  systemActorLabel: string
  dateText: string
  copyEmailLabel: string
  isEmailCopied: boolean
  onCopyEmail: (log: AuditLog) => void
}

/** Ligne d'une entrée d'audit — acteur (email copiable et tronqué, ou "système"), type d'évènement teinté, date. */
export function ActivityLogRow({ log, systemActorLabel, dateText, copyEmailLabel, isEmailCopied, onCopyEmail }: ActivityLogRowProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: ACTIVITY_GRID_COLUMNS,
        padding: '15px 4px',
        fontSize: '13.5px',
        borderBottom: '1px solid var(--step-border-subtle)',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
        <div
          title={log.actor_email ?? systemActorLabel}
          style={{
            fontFamily: log.actor_email ? 'var(--font-jetbrains-mono)' : undefined,
            color: log.actor_email ? 'var(--step-text-primary)' : 'var(--step-text-faint)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            minWidth: 0,
          }}
        >
          {log.actor_email ?? systemActorLabel}
        </div>
        {log.actor_email && (
          <button
            type="button"
            aria-label={copyEmailLabel}
            onClick={() => onCopyEmail(log)}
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
        )}
      </div>
      <div style={{ fontFamily: 'var(--font-jetbrains-mono)', fontWeight: 600, color: getEventToneColor(log.event_type) }}>
        {formatEventType(log.event_type)}
      </div>
      <div style={{ color: 'var(--step-text-tertiary)' }}>{dateText}</div>
    </div>
  )
}
