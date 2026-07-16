'use client'

import { accentGradient, type Accent } from '@/lib/ui/accent'

/** A single selectable segment of a {@link SegmentedTabs}. */
export interface SegmentedTabOption<T extends string> {
  value: T
  label: string
}

/** Props for {@link SegmentedTabs}. */
export interface SegmentedTabsProps<T extends string> {
  /** Currently selected option value. */
  value: T
  /** Called with the new value when a segment is clicked. */
  onChange: (value: T) => void
  /** Segments to render, in order. */
  options: SegmentedTabOption<T>[]
  /** Accent for the active tab — `dev` (indigo, default) or `admin` (amber). */
  accent?: Accent
}

/** Pill-shaped tab selector (2 to 3 segments) — Step design system tokens. */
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
