'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { DEV_APPS } from '@/lib/mock-data'
import type { AppData } from '@/lib/types'
import { paths } from '@/paths'

export default function AdminApps() {
  const { lang } = useLanguage()
  const t = DICT[lang].admin

  const [apps, setApps] = useState<AppData[]>(DEV_APPS.map((a) => ({ ...a })))

  const toggleDisable = (idx: number) => {
    setApps((prev) =>
      prev.map((a, i) => (i === idx ? { ...a, disabled: !a.disabled } : a))
    )
  }

  const deleteApp = (idx: number) => {
    setApps((prev) => prev.filter((_, i) => i !== idx))
  }

  const getStatusLabel = (app: AppData) => {
    if (app.disabled) return t.statDesactivee
    if (app.isTest) return t.statActive
    return t.statActive
  }

  const getStatusColor = (app: AppData) =>
    app.disabled ? 'oklch(65% 0.18 30)' : 'oklch(70% 0.15 145)'

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div style={{ fontSize: '24px', fontWeight: 700, color: 'oklch(97% 0.01 264)' }}>
          {t.appMgmt}
        </div>
        <Link
          href={paths.dashboard.createApp}
          style={{
            background: 'linear-gradient(135deg, oklch(68% 0.19 275), oklch(65% 0.16 300))',
            color: '#0a0b0f',
            padding: '11px 20px',
            borderRadius: '10px',
            fontWeight: 600,
            fontSize: '14px',
            cursor: 'pointer',
            textDecoration: 'none',
          }}
        >
          {t.createApp}
        </Link>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {apps.map((app, i) => (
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
                <div style={{ fontSize: '13px', color: 'oklch(50% 0.02 264)', marginTop: '3px' }}>
                  {t.owner} : {app.owner}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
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
                    color: getStatusColor(app),
                    marginTop: '2px',
                  }}
                >
                  {getStatusLabel(app)}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => toggleDisable(i)}
                  style={{
                    cursor: 'pointer',
                    fontSize: '13px',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: '1px solid oklch(30% 0.01 264)',
                    color: 'oklch(85% 0.01 264)',
                    background: 'transparent',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {app.disabled ? t.activer : t.desactiver}
                </button>
                <button
                  style={{
                    cursor: 'pointer',
                    fontSize: '13px',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: '1px solid oklch(30% 0.01 264)',
                    color: 'oklch(85% 0.01 264)',
                    background: 'transparent',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {t.edit}
                </button>
                <button
                  onClick={() => deleteApp(i)}
                  style={{
                    cursor: 'pointer',
                    fontSize: '13px',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: '1px solid oklch(35% 0.1 30)',
                    color: 'oklch(65% 0.18 30)',
                    background: 'transparent',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {t.delete}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
