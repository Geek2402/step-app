'use client'

import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'

export default function LandingFooter() {
  const { lang } = useLanguage()
  const t = DICT[lang].landing

  return (
    <footer
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '32px 64px',
        borderTop: '1px solid oklch(22% 0.01 264)',
        fontSize: '14px',
        color: 'oklch(50% 0.02 264)',
        maxWidth: '1440px',
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div>© 2026 Step</div>
      <div style={{ display: 'flex', gap: '28px' }}>
        <span style={{ cursor: 'pointer' }}>GitHub</span>
        <span style={{ cursor: 'pointer' }}>{t.footerStatus}</span>
        <span style={{ cursor: 'pointer' }}>{t.footerContact}</span>
      </div>
    </footer>
  )
}
