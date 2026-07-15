'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import LangToggle from '@/components/ui/lang-toggle'
import { useIsAuthenticated } from '@/lib/auth/use-is-authenticated'

import { paths } from '@/paths'

export default function LandingNav() {
  const { lang } = useLanguage()
  const t = DICT[lang].landing
  const isAuthenticated = useIsAuthenticated()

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
      <Link
        href={paths.root}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontWeight: 700,
          fontSize: '21px',
          color: 'oklch(97% 0.01 264)',
          textDecoration: 'none',
        }}
      >
        <Image src="/image/logo/icon.svg" alt="" width={26} height={26} priority />
        Step
      </Link>

      <div style={{ display: 'flex', gap: '40px', fontSize: '15px', color: 'oklch(70% 0.02 264)' }}>
        <Link href={paths.dashboard.docs} style={{ color: 'inherit', textDecoration: 'none', cursor: 'pointer' }}>
          {t.navDocs}
        </Link>
        <Link href={paths.pricing} style={{ color: 'inherit', textDecoration: 'none', cursor: 'pointer' }}>
          {t.navPricing}
        </Link>
      </div>

      <div style={{ display: 'flex', gap: '16px', alignItems: 'center', fontSize: '15px', flexShrink: 0 }}>
        <LangToggle size="md" />
        {!isAuthenticated && (
          <Link
            href={paths.auth.signIn}
            style={{ color: 'oklch(88% 0.01 264)', whiteSpace: 'nowrap', flexShrink: 0, textDecoration: 'none' }}
          >
            {t.navLogin}
          </Link>
        )}
        <Link
          href={isAuthenticated ? paths.dashboard.overview : paths.auth.signUp}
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
          {isAuthenticated ? t.ctaDashboard : t.ctaStart}
        </Link>
      </div>
    </nav>
  )
}
