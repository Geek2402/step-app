'use client'

import { accentColor, type Accent } from '@/lib/ui/accent'

export type SettingsSection = 'general' | 'password' | 'delete'

export interface SettingsSidebarProps {
  section: SettingsSection
  onSectionChange: (section: SettingsSection) => void
  labels: {
    general: string
    password: string
    delete: string
  }
  /** Accent de la section active (hors "Supprimer mon compte", toujours rouge) — `dev` (indigo, défaut) ou `admin` (ambre). */
  accent?: Accent
}

const SECTIONS: { value: SettingsSection; labelKey: keyof SettingsSidebarProps['labels'] }[] = [
  { value: 'general', labelKey: 'general' },
  { value: 'password', labelKey: 'password' },
  { value: 'delete', labelKey: 'delete' },
]

/** Colonne de gauche (1/3) de `/dashboard/settings` : les 3 sections du compte. */
export function SettingsSidebar({ section, onSectionChange, labels, accent = 'dev' }: SettingsSidebarProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
      {SECTIONS.map((s) => {
        const isActive = section === s.value
        const isDanger = s.value === 'delete'
        return (
          <button
            key={s.value}
            type="button"
            onClick={() => onSectionChange(s.value)}
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: 'var(--radius-md)',
              border: 'none',
              fontSize: '14.5px',
              fontWeight: 600,
              textAlign: 'left',
              cursor: 'pointer',
              background: isActive
                ? isDanger
                  ? 'color-mix(in oklch, var(--step-status-error) 18%, transparent)'
                  : `color-mix(in oklch, ${accentColor(accent)} 18%, transparent)`
                : 'transparent',
              color: isActive
                ? isDanger
                  ? 'var(--step-status-error)'
                  : accentColor(accent)
                : isDanger
                  ? 'var(--step-status-error)'
                  : 'var(--step-text-secondary)',
            }}
          >
            {labels[s.labelKey]}
          </button>
        )
      })}
    </div>
  )
}