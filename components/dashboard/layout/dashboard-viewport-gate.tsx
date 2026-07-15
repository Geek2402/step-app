'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { MonitorIcon, SignOutIcon } from '@phosphor-icons/react'
import { useLanguage } from '@/app/providers'
import { paths } from '@/paths'
import { authClient } from '@/lib/auth/client'
import LangToggle from '@/components/ui/lang-toggle'

/**
 * Écran affiché à la place du dashboard en dessous du breakpoint `lg` (1024px) — le
 * dashboard est desktop-first et n'est pas pensé pour les petits écrans (cf. dashboards
 * type back-office : Stripe, AWS Console...). Monté en permanence par `DashboardShell` et
 * juste basculé en CSS (`flex lg:hidden`), donc pas de flash ni de détection JS de largeur.
 */
export default function DashboardViewportGate() {
  const { lang } = useLanguage()
  const router = useRouter()

  const copy = lang === 'fr'
    ? {
        title: 'Écran trop petit',
        body: "Le dashboard Step n'est pas encore optimisé pour les petits écrans. Reviens depuis un ordinateur, ou agrandis la fenêtre.",
        backHome: "Retour à l'accueil",
        logout: 'Se déconnecter',
      }
    : {
        title: 'Screen too small',
        body: "The Step dashboard isn't optimized for small screens yet. Come back from a computer, or widen your window.",
        backHome: 'Back to home',
        logout: 'Sign out',
      }

  async function handleLogout() {
    await authClient.logout()
    router.push(paths.auth.signIn)
  }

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
        overflow: 'hidden',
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
          width: 'min(420px, 100%)',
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
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: 'var(--step-icon-tile-bg)',
              color: 'var(--step-accent-indigo)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
            }}
          >
            <MonitorIcon size={26} weight="bold" />
          </div>

          <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--step-text-primary)', marginBottom: '8px' }}>
            {copy.title}
          </div>
          <div
            style={{
              fontSize: '14px',
              color: 'var(--step-text-tertiary)',
              lineHeight: 1.6,
              marginBottom: '24px',
            }}
          >
            {copy.body}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
            <Link
              href={paths.root}
              style={{
                background: 'var(--step-gradient-primary)',
                color: 'var(--step-bg-base)',
                padding: '13px',
                borderRadius: '10px',
                fontWeight: 600,
                fontSize: '14.5px',
                textDecoration: 'none',
              }}
            >
              {copy.backHome}
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              style={{
                background: 'transparent',
                border: '1px solid var(--step-border-strong)',
                color: 'var(--step-text-primary)',
                padding: '13px',
                borderRadius: '10px',
                fontWeight: 600,
                fontSize: '14.5px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <SignOutIcon size={16} />
              {copy.logout}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
