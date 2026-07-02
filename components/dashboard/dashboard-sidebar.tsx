'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries'
import LangToggle from '@/components/ui/lang-toggle'

const navDefs = [
  { key: '/dashboard', icon: '◧', labelKey: 'navOverview' },
  { key: '/dashboard/apps', icon: '▦', labelKey: 'navApps' },
  { key: '/dashboard/metrics', icon: '▲', labelKey: 'navMetrics' },
  { key: '/dashboard/users', icon: '◍', labelKey: 'navUsers' },
  { key: '/dashboard/docs', icon: '▤', labelKey: 'navDocs' },
] as const

export default function DashboardSidebar() {
  const pathname = usePathname()
  const { lang } = useLanguage()
  const t = DICT[lang].dev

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
      {/* Logo + Lang */}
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
          Step
        </div>
        <LangToggle size="sm" />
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
                background: isActive ? 'oklch(24% 0.05 275)' : 'transparent',
                color: isActive ? 'oklch(85% 0.15 275)' : 'oklch(70% 0.02 264)',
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
            background: 'oklch(30% 0.05 275)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '13px',
            fontWeight: 700,
            color: 'oklch(85% 0.15 275)',
            flexShrink: 0,
          }}
        >
          AL
        </div>
        <div>
          <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'oklch(92% 0.01 264)' }}>
            Ada Lovelace
          </div>
          <div style={{ fontSize: '12px', color: 'oklch(50% 0.02 264)' }}>dev@acme.com</div>
        </div>
      </div>
    </div>
  )
}
