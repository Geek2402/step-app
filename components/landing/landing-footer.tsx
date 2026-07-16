'use client'

import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'

/** Landing page footer — copyright notice and secondary links. */
export default function LandingFooter() {
  const { lang } = useLanguage()
  const t = DICT[lang].landing

  return (
    <footer
      className="step-container flex flex-col sm:flex-row items-center justify-between gap-4"
      style={{
        paddingTop: '32px',
        paddingBottom: '32px',
        borderTop: '1px solid var(--step-border-default)',
        fontSize: '14px',
        color: 'var(--step-text-muted)',
      }}
    >
      <div>© 2026 Step</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '28px' }}>
        <span style={{ cursor: 'pointer' }}>GitHub</span>
        <span style={{ cursor: 'pointer' }}>{t.footerStatus}</span>
        <span style={{ cursor: 'pointer' }}>{t.footerContact}</span>
      </div>
    </footer>
  )
}
