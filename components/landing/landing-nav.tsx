'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import LangToggle from '@/components/ui/lang-toggle'
import { useIsAuthenticated } from '@/lib/auth/use-is-authenticated'

import { paths } from '@/paths'

/** Landing page top navigation bar — logo, links, language toggle, auth CTAs, and a mobile menu. */
export default function LandingNav() {
  const { lang } = useLanguage()
  const t = DICT[lang].landing
  const isAuthenticated = useIsAuthenticated()
  const [menuOpen, setMenuOpen] = useState(false)

  const menuLabel = lang === 'fr'
    ? (menuOpen ? 'Fermer le menu' : 'Ouvrir le menu')
    : (menuOpen ? 'Close menu' : 'Open menu')

  return (
    <nav className="step-container relative" style={{ paddingTop: '22px', paddingBottom: '22px' }}>
      <div className="flex items-center justify-between gap-4">
        <Link
          href={paths.root}
          className="flex items-center gap-2.5 shrink-0"
          style={{
            fontWeight: 700,
            fontSize: '21px',
            color: 'var(--step-text-primary-strong)',
            textDecoration: 'none',
          }}
        >
          <Image src="/image/logo/icon.svg" alt="" width={26} height={26} priority />
          Step
        </Link>

        {/* Nav links — hidden on small screens, folded into the mobile menu instead */}
        <div
          className="hidden md:flex items-center gap-10"
          style={{ fontSize: '15px', color: 'var(--step-text-secondary)' }}
        >
          <Link href={paths.dashboard.docs} style={{ color: 'inherit', textDecoration: 'none' }}>
            {t.navDocs}
          </Link>
          <Link href={paths.pricing} style={{ color: 'inherit', textDecoration: 'none' }}>
            {t.navPricing}
          </Link>
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-4 shrink-0" style={{ fontSize: '15px' }}>
          <LangToggle size="md" />
          {!isAuthenticated && (
            <Link
              href={paths.auth.signIn}
              style={{ color: 'var(--step-text-primary)', whiteSpace: 'nowrap', textDecoration: 'none' }}
            >
              {t.navLogin}
            </Link>
          )}
          <Link
            href={isAuthenticated ? paths.dashboard.overview : paths.auth.signUp}
            style={{
              background: 'var(--step-text-primary-strong)',
              color: 'var(--step-bg-base)',
              padding: '11px 20px',
              borderRadius: '100px',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              textDecoration: 'none',
            }}
          >
            {isAuthenticated ? t.ctaDashboard : t.ctaStart}
          </Link>
        </div>

        {/* Mobile: lang toggle stays visible (per design system) + burger */}
        <div className="flex md:hidden items-center gap-3 shrink-0">
          <LangToggle size="sm" />
          <button
            type="button"
            aria-label={menuLabel}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              border: '1px solid var(--step-border-strong)',
              background: 'transparent',
              color: 'var(--step-text-primary)',
              cursor: 'pointer',
            }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div
          className="md:hidden flex flex-col"
          style={{
            marginTop: '16px',
            padding: '16px',
            gap: '4px',
            background: 'var(--step-bg-card)',
            border: '1px solid var(--step-border-default)',
            borderRadius: '14px',
          }}
        >
          <Link
            href={paths.dashboard.docs}
            onClick={() => setMenuOpen(false)}
            style={{ padding: '12px 8px', fontSize: '15px', color: 'var(--step-text-secondary)', textDecoration: 'none' }}
          >
            {t.navDocs}
          </Link>
          <Link
            href={paths.pricing}
            onClick={() => setMenuOpen(false)}
            style={{ padding: '12px 8px', fontSize: '15px', color: 'var(--step-text-secondary)', textDecoration: 'none' }}
          >
            {t.navPricing}
          </Link>

          <div style={{ height: '1px', background: 'var(--step-border-default)', margin: '8px 0' }} />

          {!isAuthenticated && (
            <Link
              href={paths.auth.signIn}
              onClick={() => setMenuOpen(false)}
              style={{ padding: '12px 8px', fontSize: '15px', color: 'var(--step-text-primary)', textDecoration: 'none' }}
            >
              {t.navLogin}
            </Link>
          )}
          <Link
            href={isAuthenticated ? paths.dashboard.overview : paths.auth.signUp}
            onClick={() => setMenuOpen(false)}
            style={{
              textAlign: 'center',
              marginTop: '4px',
              background: 'var(--step-text-primary-strong)',
              color: 'var(--step-bg-base)',
              padding: '12px 20px',
              borderRadius: '100px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            {isAuthenticated ? t.ctaDashboard : t.ctaStart}
          </Link>
        </div>
      )}
    </nav>
  )
}
