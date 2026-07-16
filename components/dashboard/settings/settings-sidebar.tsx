'use client'

import { accentColor, type Accent } from '@/lib/ui/accent'

/** Identifies which section of the settings page is currently displayed. */
export type SettingsSection = 'general' | 'password' | 'delete'

export interface SettingsSidebarProps {
  section: SettingsSection
  onSectionChange: (section: SettingsSection) => void
  labels: {
    general: string
    password: string
    delete: string
  }
  /** Accent of the active section (except "Delete my account", always red) — `dev` (indigo, default) or `admin` (amber). */
  accent?: Accent
}

/** Ordered list of settings sidebar sections with the label key used to look up their display text. */
const SECTIONS: { value: SettingsSection; labelKey: keyof SettingsSidebarProps['labels'] }[] = [
  { value: 'general', labelKey: 'general' },
  { value: 'password', labelKey: 'password' },
  { value: 'delete', labelKey: 'delete' },
]

/** Left column (1/3) of `/dashboard/settings`: the 3 account sections. */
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