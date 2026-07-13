'use client'

import { accentGradient, type Accent } from '@/lib/ui/accent'

export interface SegmentedTabOption<T extends string> {
  value: T
  label: string
}

export interface SegmentedTabsProps<T extends string> {
  value: T
  onChange: (value: T) => void
  options: SegmentedTabOption<T>[]
  /** Accent de l'onglet actif — `dev` (indigo, défaut) ou `admin` (ambre). */
  accent?: Accent
}

/** Sélecteur à onglets en pilule (2 à 3 segments) — tokens du design system Step. */
export function SegmentedTabs<T extends string>({ value, onChange, options, accent = 'dev' }: SegmentedTabsProps<T>) {
  return (
    <div
      style={{
        display: 'inline-flex',
        gap: '4px',
        padding: '4px',
        background: 'var(--step-bg-input)',
        border: '1px solid var(--step-border-default)',
        borderRadius: 'var(--radius-md)',
        marginBottom: '20px',
      }}
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            style={{
              padding: '7px 16px',
              fontSize: '13.5px',
              fontWeight: 600,
              borderRadius: 'var(--radius-sm)',
              border: 'none',
              cursor: 'pointer',
              background: active ? accentGradient(accent) : 'transparent',
              color: active ? 'var(--step-bg-base)' : 'var(--step-text-secondary)',
            }}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
