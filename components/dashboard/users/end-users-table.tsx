'use client'

import type { EndUser } from '@/types/end-user'
import { EndUserRow, END_USERS_GRID_COLUMNS } from './end-user-row'

/** Props for {@link EndUsersTable}. */
export interface EndUsersTableProps {
  endUsers: EndUser[]
  colName: string
  colEmail: string
  colFirstSeen: string
  colLastActive: string
  colStatus: string
  statusLabel: (endUser: EndUser) => string
  formatDate: (iso: string | null) => string
  copyEmailLabel: string
  copiedEmailId: string | null
  onCopyEmail: (endUser: EndUser) => void
}

/** Table (CSS Grid) of an app's end-users — header + one `EndUserRow` per user. */
export function EndUsersTable({
  endUsers,
  colName,
  colEmail,
  colFirstSeen,
  colLastActive,
  colStatus,
  statusLabel,
  formatDate,
  copyEmailLabel,
  copiedEmailId,
  onCopyEmail,
}: EndUsersTableProps) {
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
          gridTemplateColumns: END_USERS_GRID_COLUMNS,
          padding: '14px 4px',
          fontSize: '12px',
          letterSpacing: '0.08em',
          color: 'var(--step-text-muted)',
          borderBottom: '1px solid var(--step-border-default)',
        }}
      >
        <div>{colName}</div>
        <div>{colEmail}</div>
        <div>{colFirstSeen}</div>
        <div>{colLastActive}</div>
        <div>{colStatus}</div>
      </div>

      {endUsers.map((endUser) => (
        <EndUserRow
          key={endUser.id}
          endUser={endUser}
          statusText={statusLabel(endUser)}
          firstSeenText={formatDate(endUser.first_login)}
          lastActiveText={formatDate(endUser.last_active)}
          copyEmailLabel={copyEmailLabel}
          isEmailCopied={copiedEmailId === endUser.id}
          onCopyEmail={onCopyEmail}
        />
      ))}
    </div>
  )
}
