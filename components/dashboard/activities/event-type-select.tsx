'use client'

import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { type Accent } from '@/lib/ui/accent'
import type { AuditEventType } from '@/types/audit-log'

export interface EventTypeSelectProps {
  /** Type d'évènement sélectionné, ou `'all'` — dans ce cas aucun paramètre `event_type` n'est envoyé au backend. */
  value: AuditEventType | 'all'
  onChange: (value: AuditEventType | 'all') => void
  /** Types d'évènement proposés (en plus de l'option "Tous"). */
  options: readonly AuditEventType[]
  allLabel: string
  /** Libellé bilingue d'un type d'évènement. */
  formatLabel: (eventType: AuditEventType) => string
  /** Accent du select — `dev` (indigo, défaut) ou `admin` (ambre). */
  accent?: Accent
}

/**
 * Select de filtrage par type d'évènement d'audit — option "Tous" (aucun filtre) + un type précis.
 * Le panneau déroulant est limité en hauteur et scrolle (voir `SelectContent`).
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
