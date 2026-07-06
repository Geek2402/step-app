'use client'

import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { DEV_USERS, getUserStatusColor } from '@/lib/mock-data'

export default function DashboardUsers() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev

  const getStatusLabel = (status: string) => {
    if (status === 'active') return t.statActif
    if (status === 'blocked') return t.statBloque
    return t.statInactif
  }

  return (
    <div>
      <div style={{ fontSize: '24px', fontWeight: 700, color: 'oklch(97% 0.01 264)', marginBottom: '28px' }}>
        {t.usersTitle}
      </div>
      <div
        style={{
          background: '#0e0f16',
          border: '1px solid oklch(20% 0.01 264)',
          borderRadius: '14px',
          padding: '8px 24px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.4fr 1fr 1fr 1fr 1fr',
            padding: '14px 4px',
            fontSize: '12px',
            color: 'oklch(50% 0.02 264)',
            borderBottom: '1px solid oklch(20% 0.01 264)',
          }}
        >
          <div>{t.colEmail}</div>
          <div>{t.colApp}</div>
          <div>{t.colFirstSeen}</div>
          <div>{t.colLastActive}</div>
          <div>{t.colStatus}</div>
        </div>
        {DEV_USERS.map((u, i) => (
          <div
            key={i}
            style={{
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr 1fr 1fr 1fr',
              padding: '15px 4px',
              fontSize: '13.5px',
              color: 'oklch(85% 0.01 264)',
              borderBottom: '1px solid oklch(16% 0.01 264)',
              alignItems: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-jetbrains-mono)' }}>{u.email}</div>
            <div style={{ color: 'oklch(65% 0.02 264)' }}>{u.app}</div>
            <div style={{ color: 'oklch(55% 0.02 264)' }}>{u.firstSeen}</div>
            <div style={{ color: 'oklch(55% 0.02 264)' }}>
              {lang === 'fr' ? u.lastActive_fr : u.lastActive_en}
            </div>
            <div style={{ color: getUserStatusColor(u.status) }}>{getStatusLabel(u.status)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
