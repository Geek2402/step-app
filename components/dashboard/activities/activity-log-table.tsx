'use client'

import type { AuditLog, AuditEventType } from '@/types/audit-log'
import { ActivityLogRow, ACTIVITY_GRID_COLUMNS } from './activity-log-row'

export interface ActivityLogTableProps {
  logs: AuditLog[]
  colActor: string
  colEventType: string
  colDate: string
  systemActorLabel: string
  formatDate: (iso: string) => string
  formatEventType: (eventType: AuditEventType) => string
  copyEmailLabel: string
  copiedLogId: string | null
  onCopyEmail: (log: AuditLog) => void
}

/** Tableau (CSS Grid) des activités d'une app — en-tête + une `ActivityLogRow` par entrée. */
export function ActivityLogTable({
  logs,
  colActor,
  colEventType,
  colDate,
  systemActorLabel,
  formatDate,
  formatEventType,
  copyEmailLabel,
  copiedLogId,
  onCopyEmail,
}: ActivityLogTableProps) {
  return (
    <div
      style={{
        background: 'var(--step-bg-card)',
        border: '1px solid var(--step-border-default)',
        borderRadius: 'var(--radius-xl)',
        padding: '8px 24px',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: ACTIVITY_GRID_COLUMNS,
          padding: '14px 4px',
          fontSize: '12px',
          letterSpacing: '0.08em',
          color: 'var(--step-text-muted)',
          borderBottom: '1px solid var(--step-border-default)',
        }}
      >
        <div>{colActor}</div>
        <div>{colEventType}</div>
        <div>{colDate}</div>
      </div>

      {logs.map((log) => (
        <ActivityLogRow
          key={log.id}
          log={log}
          systemActorLabel={systemActorLabel}
          eventTypeText={formatEventType(log.event_type)}
          dateText={formatDate(log.created_at)}
          copyEmailLabel={copyEmailLabel}
          isEmailCopied={copiedLogId === log.id}
          onCopyEmail={onCopyEmail}
        />
      ))}
    </div>
  )
}
