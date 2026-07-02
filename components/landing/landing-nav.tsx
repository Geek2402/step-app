'use client'

import Link from 'next/link'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries'
import LangToggle from '@/components/ui/lang-toggle'

export default function LandingNav() {
  const { lang } = useLanguage()
  const t = DICT[lang].landing

  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '26px 64px',
        maxWidth: '1440px',
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontWeight: 700,
          fontSize: '21px',
          color: 'oklch(97% 0.01 264)',
        }}
      >
        <div
          style={{
            width: '26px',
            height: '26px',
            borderRadius: '7px',
            background: 'linear-gradient(135deg, oklch(70% 0.18 275), oklch(70% 0.15 320))',
          }}
        />
        Step
      </div>

      <div style={{ display: 'flex', gap: '40px', fontSize: '15px', color: 'oklch(70% 0.02 264)' }}>
        <span style={{ cursor: 'pointer' }}>{t.navProduct}</span>
        <span style={{ cursor: 'pointer' }}>{t.navDocs}</span>
        <span style={{ cursor: 'pointer' }}>{t.navPricing}</span>
      </div>

      <div style={{ display: 'flex', gap: '16px', alignItems: 'center', fontSize: '15px', flexShrink: 0 }}>
        <LangToggle size="md" />
        <Link
          href="/login"
          style={{ color: 'oklch(88% 0.01 264)', whiteSpace: 'nowrap', flexShrink: 0, textDecoration: 'none' }}
        >
          {t.navLogin}
        </Link>
        <Link
          href="/signup"
          style={{
            background: 'oklch(97% 0.01 264)',
            color: '#0a0b0f',
            padding: '11px 20px',
            borderRadius: '100px',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            flexShrink: 0,
            textDecoration: 'none',
          }}
        >
          {t.ctaStart}
        </Link>
      </div>
    </nav>
  )
}
