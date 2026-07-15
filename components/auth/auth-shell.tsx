'use client'

import Link from 'next/link'
import Image from 'next/image'
import { paths } from '@/paths'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import LangToggle from '@/components/ui/lang-toggle'

interface AuthShellProps {
  children: React.ReactNode
}

/**
 * Coquille visuelle partagée par toutes les pages `/auth/*` : halo, header (logo + langue),
 * carte centrale et mentions légales. Respecte le design system Step.
 */
export default function AuthShell({ children }: AuthShellProps) {
  const { lang } = useLanguage()
  const t = DICT[lang].auth

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--step-bg-base)',
        position: 'relative',
        overflowX: 'hidden',
        overflowY: 'auto',
        padding: 'clamp(24px, 6vw, 40px) clamp(16px, 5vw, 24px)',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-200px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'clamp(480px, 140vw, 900px)',
          height: 'clamp(280px, 45vw, 500px)',
          background: 'radial-gradient(ellipse at center, var(--step-indigo-glow), transparent 70%)',
          filter: 'blur(20px)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          width: 'min(440px, 100%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '28px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ flex: '1 1 0' }} />
          <Link
            href={paths.root}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '22px',
              color: 'var(--step-text-primary-strong)',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            <Image src="/image/logo/icon.svg" alt="" width={26} height={26} priority />
            Step
          </Link>
          <div style={{ flex: '1 1 0', display: 'flex', justifyContent: 'flex-end' }}>
            <LangToggle size="sm" />
          </div>
        </div>

        <div
          style={{
            background: 'var(--step-bg-card)',
            border: '1px solid var(--step-border-default)',
            borderRadius: '18px',
            padding: 'clamp(24px, 6vw, 40px)',
            boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
          }}
        >
          {children}
        </div>

        <div style={{ textAlign: 'center', fontSize: '13px', color: 'var(--step-text-faint)' }}>{t.terms}</div>
      </div>
    </div>
  )
}
