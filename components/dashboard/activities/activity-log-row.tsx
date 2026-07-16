'use client'

import { CopyIcon, CheckIcon } from '@phosphor-icons/react'
import type { AuditLog, AuditEventType } from '@/types/audit-log'

/** Shared CSS Grid column template used by the activity log table header and rows. */
export const ACTIVITY_GRID_COLUMNS = '1.6fr 1.6fr 1fr'

/** Semantic tone of an event type, derived from its name (failure/denial vs success vs neutral). */
function getEventToneColor(eventType: AuditEventType): string {
  if (/failed|denied|invalid|deleted/.test(eventType)) return 'var(--step-status-error)'
  if (/deactivated|demoted/.test(eventType)) return 'var(--step-status-warning)'
  if (/success|created|activated|registered|promoted|rotated/.test(eventType)) return 'var(--step-status-success)'
  return 'var(--step-text-secondary)'
}

/** Props for {@link ActivityLogRow}. */
export interface ActivityLogRowProps {
  log: AuditLog
  systemActorLabel: string
  eventTypeText: string
  dateText: string
  copyEmailLabel: string
  isEmailCopied: boolean
  onCopyEmail: (log: AuditLog) => void
}

/** Row of an audit entry — actor (copyable and truncated email, or "system"), tinted event type, date. */
export function ActivityLogRow({
  log,
  systemActorLabel,
  eventTypeText,
  dateText,
  copyEmailLabel,
  isEmailCopied,
  onCopyEmail,
}: ActivityLogRowProps) {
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
      <div
        title={eventTypeText}
        style={{
          fontFamily: 'var(--font-jetbrains-mono)',
          fontWeight: 600,
          color: getEventToneColor(log.event_type),
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          minWidth: 0,
        }}
      >
        {eventTypeText}
      </div>
      <div style={{ color: 'var(--step-text-tertiary)' }}>{dateText}</div>
    </div>
  )
}
