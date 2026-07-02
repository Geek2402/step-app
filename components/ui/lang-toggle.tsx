'use client'

import { useLanguage } from '@/app/providers'

interface LangToggleProps {
  size?: 'sm' | 'md'
}

export default function LangToggle({ size = 'md' }: LangToggleProps) {
  const { lang, toggleLang } = useLanguage()

  const pad = size === 'sm' ? '4px 8px' : '7px 12px'
  const fs = size === 'sm' ? '11px' : '13px'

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
          background: lang === 'fr' ? 'oklch(65% 0.19 275)' : 'transparent',
          color: lang === 'fr' ? '#0b0c10' : 'oklch(70% 0.02 264)',
        }}
      >
        FR
      </span>
      <span
        style={{
          padding: pad,
          fontSize: fs,
          background: lang === 'en' ? 'oklch(65% 0.19 275)' : 'transparent',
          color: lang === 'en' ? '#0b0c10' : 'oklch(70% 0.02 264)',
        }}
      >
        EN
      </span>
    </div>
  )
}
