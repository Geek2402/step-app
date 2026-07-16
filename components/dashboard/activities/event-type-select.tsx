'use client'

import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { type Accent } from '@/lib/ui/accent'
import type { AuditEventType } from '@/types/audit-log'

/** Props for {@link EventTypeSelect}. */
export interface EventTypeSelectProps {
  /** Selected event type, or `'all'` — in that case no `event_type` parameter is sent to the backend. */
  value: AuditEventType | 'all'
  onChange: (value: AuditEventType | 'all') => void
  /** Event types offered (in addition to the "All" option). */
  options: readonly AuditEventType[]
  allLabel: string
  /** Bilingual label of an event type. */
  formatLabel: (eventType: AuditEventType) => string
  /** Accent of the select — `dev` (indigo, default) or `admin` (amber). */
  accent?: Accent
}

/**
 * Filter select by audit event type — "All" option (no filter) + a specific type.
 * The dropdown panel is height-limited and scrolls (see `SelectContent`).
 */
export function EventTypeSelect({ value, onChange, options, allLabel, formatLabel, accent = 'dev' }: EventTypeSelectProps) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as AuditEventType | 'all')}>
      <SelectTrigger accent={accent} className="min-w-[180px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all" accent={accent}>
          {allLabel}
        </SelectItem>
        {options.map((eventType) => (
          <SelectItem key={eventType} value={eventType} accent={accent}>
            {formatLabel(eventType)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
