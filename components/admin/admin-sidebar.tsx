'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries'

const navDefs = [
  { key: '/admin', icon: '◧', labelKey: 'navOverview' },
  { key: '/admin/users', icon: '◍', labelKey: 'navUsers' },
  { key: '/admin/apps', icon: '▦', labelKey: 'navApps' },
  { key: '/admin/apps/new', icon: '+', labelKey: 'navCreate' },
  { key: '/admin/metrics', icon: '▲', labelKey: 'navMetrics' },
] as const

export default function AdminSidebar() {
  const pathname = usePathname()
  const { lang, toggleLang } = useLanguage()
  const t = DICT[lang].admin

  return (
    <div
      style={{
        width: '240px',
        flexShrink: 0,
        borderRight: '1px solid oklch(20% 0.01 264)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 16px',
        gap: '28px',
        position: 'sticky',
        top: 0,
        height: '100vh',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontWeight: 700,
            fontSize: '19px',
            color: 'oklch(97% 0.01 264)',
          }}
        >
          <div
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '6px',
              background: 'linear-gradient(135deg, oklch(70% 0.18 275), oklch(70% 0.15 320))',
            }}
          />
          Step{' '}
          <span
            style={{
              fontSize: '11px',
              fontWeight: 600,
              color: 'oklch(65% 0.18 30)',
              background: 'oklch(24% 0.06 30)',
              padding: '2px 7px',
              borderRadius: '5px',
              marginLeft: '2px',
            }}
          >
            ADMIN
          </span>
        </div>
      </div>

      {/* Lang toggle */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div
          onClick={toggleLang}
          style={{
            display: 'flex',
            border: '1px solid oklch(30% 0.01 264)',
            borderRadius: '100px',
            overflow: 'hidden',
            cursor: 'pointer',
          }}
        >
          <span
            style={{
              padding: '5px 10px',
              fontSize: '11px',
              background: lang === 'fr' ? 'oklch(65% 0.19 275)' : 'transparent',
              color: lang === 'fr' ? '#0b0c10' : 'oklch(70% 0.02 264)',
            }}
          >
            FR
          </span>
          <span
            style={{
              padding: '5px 10px',
              fontSize: '11px',
              background: lang === 'en' ? 'oklch(65% 0.19 275)' : 'transparent',
              color: lang === 'en' ? '#0b0c10' : 'oklch(70% 0.02 264)',
            }}
          >
            EN
          </span>
        </div>
      </div>

      {/* Nav */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <div
          style={{
            fontSize: '11px',
            letterSpacing: '0.08em',
            color: 'oklch(45% 0.02 264)',
            padding: '8px 12px 4px',
          }}
        >
          {t.sidebarLabel}
        </div>
        {navDefs.map((item) => {
          const isActive = pathname === item.key
          return (
            <Link
              key={item.key}
              href={item.key}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 12px',
                borderRadius: '8px',
                fontSize: '14.5px',
                fontWeight: 500,
                background: isActive ? 'oklch(24% 0.06 30)' : 'transparent',
                color: isActive ? 'oklch(80% 0.16 30)' : 'oklch(70% 0.02 264)',
                textDecoration: 'none',
                cursor: 'pointer',
              }}
            >
              <span style={{ width: '16px', textAlign: 'center' }}>{item.icon}</span>
              {t[item.labelKey]}
            </Link>
          )
        })}
      </div>

      {/* User footer */}
      <div
        style={{
          marginTop: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 12px',
          borderTop: '1px solid oklch(20% 0.01 264)',
          paddingTop: '18px',
        }}
      >
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'oklch(30% 0.06 30)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '13px',
            fontWeight: 700,
            color: 'oklch(85% 0.18 30)',
            flexShrink: 0,
          }}
        >
          SA
        </div>
        <div>
          <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'oklch(92% 0.01 264)' }}>
            System Admin
          </div>
          <div style={{ fontSize: '12px', color: 'oklch(50% 0.02 264)' }}>admin@step.dev</div>
        </div>
      </div>
    </div>
  )
}
