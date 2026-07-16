'use client'

import { useLanguage } from '@/app/providers'
import { accentColor, type Accent } from '@/lib/ui/accent'

interface LangToggleProps {
  /** Toggle size — `sm` or `md` (default). */
  size?: 'sm' | 'md'
  /** Accent for the active dashboard — `dev` (indigo, default) or `admin` (amber). */
  accent?: Accent
}

/** Two-segment FR/EN pill toggle, persisted via `useLanguage` (`localStorage` key `step_lang`). */
export default function LangToggle({ size = 'md', accent = 'dev' }: LangToggleProps) {
  const { lang, toggleLang } = useLanguage()

  const pad = size === 'sm' ? '4px 8px' : '7px 12px'
  const fs = size === 'sm' ? '11px' : '13px'
  const activeBg = accentColor(accent)

  return (
    <div
      onClick={toggleLang}
      style={{
        display: 'flex',
        border: '1px solid oklch(32% 0.01 264)',
        borderRadius: '100px',
        overflow: 'hidden',
        cursor: 'pointer',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          padding: pad,
          fontSize: fs,
          background: lang === 'fr' ? activeBg : 'transparent',
          color: lang === 'fr' ? '#0b0c10' : 'oklch(70% 0.02 264)',
        }}
      >
        FR
      </span>
      <span
        style={{
          padding: pad,
          fontSize: fs,
          background: lang === 'en' ? activeBg : 'transparent',
          color: lang === 'en' ? '#0b0c10' : 'oklch(70% 0.02 264)',
        }}
      >
        EN
      </span>
    </div>
  )
}
