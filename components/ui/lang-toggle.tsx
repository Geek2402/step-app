'use client'

import { useLanguage } from '@/app/providers'

interface LangToggleProps {
  size?: 'sm' | 'md'
  /** Accent du dashboard actif — `dev` (indigo, défaut) ou `admin` (ambre). */
  accent?: 'dev' | 'admin'
}

export default function LangToggle({ size = 'md', accent = 'dev' }: LangToggleProps) {
  const { lang, toggleLang } = useLanguage()

  const pad = size === 'sm' ? '4px 8px' : '7px 12px'
  const fs = size === 'sm' ? '11px' : '13px'
  const activeBg = accent === 'admin' ? 'var(--step-accent-amber)' : 'var(--step-accent-indigo)'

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
