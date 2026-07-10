'use client'

import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { DEV_APPS, getAppStatusColor } from '@/lib/mock-data'

export default function DashboardApps() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev

  const getStatusLabel = (app: typeof DEV_APPS[number]) => {
    if (app.disabled) return t.statInactif
    if (app.isTest) return t.statTest
    return t.statActif
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div style={{ fontSize: '24px', fontWeight: 700, color: 'oklch(97% 0.01 264)' }}>
          {t.yourAppsTitle}
        </div>
        <button
          style={{
            background: 'linear-gradient(135deg, oklch(68% 0.19 275), oklch(65% 0.16 300))',
            color: '#0a0b0f',
            padding: '11px 20px',
            borderRadius: '10px',
            fontWeight: 600,
            fontSize: '14px',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {t.newApp}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {DEV_APPS.map((app) => (
          <div
            key={app.id}
            style={{
              background: '#0e0f16',
              border: '1px solid oklch(20% 0.01 264)',
              borderRadius: '14px',
              padding: '22px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: 0 }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: app.iconBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '17px',
                  fontWeight: 700,
                  color: 'oklch(95% 0.01 264)',
                  flexShrink: 0,
                }}
              >
                {app.initial}
              </div>
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: '16px',
                    fontWeight: 600,
                    color: 'oklch(95% 0.01 264)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {app.name}
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: 'oklch(50% 0.02 264)',
                    fontFamily: 'var(--font-jetbrains-mono)',
                    marginTop: '3px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {app.apiKey}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '24px',
                flexWrap: 'wrap',
                flexShrink: 0,
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '12.5px', color: 'oklch(50% 0.02 264)' }}>{t.usersLabel}</div>
                <div
                  style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: 'oklch(90% 0.01 264)',
                    fontFamily: 'var(--font-jetbrains-mono)',
                  }}
                >
                  {app.users}
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '12.5px', color: 'oklch(50% 0.02 264)' }}>{t.statusLabel}</div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: getAppStatusColor(app.disabled, app.isTest),
                    marginTop: '2px',
                  }}
                >
                  {getStatusLabel(app)}
                </div>
              </div>
              <button
                style={{
                  border: '1px solid oklch(30% 0.01 264)',
                  color: 'oklch(85% 0.01 264)',
                  padding: '9px 16px',
                  borderRadius: '8px',
                  fontSize: '13.5px',
                  cursor: 'pointer',
                  background: 'transparent',
                  whiteSpace: 'nowrap',
                }}
              >
                {t.settings}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
