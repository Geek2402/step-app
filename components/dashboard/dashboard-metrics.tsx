'use client'

import { useState } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { LOGIN_HISTORY, getStatusColor } from '@/lib/mock-data'
import StatCard from '@/components/ui/stat-card'

const APP_FILTERS = ['all', 'Acme Web', 'Acme Mobile'] as const
type AppFilter = typeof APP_FILTERS[number]

export default function DashboardMetrics() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev
  const [activeFilter, setActiveFilter] = useState<AppFilter>('all')

  const stats = [
    { label: t.metricAvgResponse, value: '142ms' },
    { label: t.metricUptime, value: '99.98%' },
    { label: t.metricReqDay, value: '18.2k' },
    { label: t.metricErrorRate, value: '0.06%' },
  ]

  const filteredHistory = activeFilter === 'all'
    ? LOGIN_HISTORY
    : LOGIN_HISTORY.filter((r) => r.app === activeFilter)

  const getStatusLabel = (s: string) => {
    if (s === 'success') return t.statSucces
    if (s === 'otp_failed') return t.statEchec
    return t.statExpire
  }

  const activeLabel = activeFilter === 'all' ? t.allApps : activeFilter

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div style={{ fontSize: '24px', fontWeight: 700, color: 'oklch(97% 0.01 264)' }}>
          {t.metrics}
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {APP_FILTERS.map((f) => {
            const isActive = activeFilter === f
            const label = f === 'all' ? t.allApps : f
            return (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{
                  cursor: 'pointer',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  fontSize: '13.5px',
                  background: isActive ? 'oklch(24% 0.05 275)' : 'transparent',
                  color: isActive ? 'oklch(85% 0.15 275)' : 'oklch(70% 0.02 264)',
                  border: '1px solid oklch(24% 0.01 264)',
                }}
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
          marginBottom: '28px',
        }}
      >
        {stats.map((s, i) => (
          <StatCard key={i} label={s.label} value={s.value} delta="" deltaColor="" />
        ))}
      </div>

      {/* Login history table */}
      <div
        style={{
          background: '#0e0f16',
          border: '1px solid oklch(20% 0.01 264)',
          borderRadius: '14px',
          padding: '24px',
        }}
      >
        <div style={{ fontSize: '15px', fontWeight: 600, color: 'oklch(94% 0.01 264)', marginBottom: '16px' }}>
          {t.loginHistory} — {activeLabel}
        </div>
        <div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
              padding: '10px 4px',
              fontSize: '12px',
              color: 'oklch(50% 0.02 264)',
              borderBottom: '1px solid oklch(20% 0.01 264)',
            }}
          >
            <div>{t.colUser}</div>
            <div>{t.colIp}</div>
            <div>{t.colStatus}</div>
            <div>{t.colDate}</div>
          </div>
          {filteredHistory.map((row, i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
                padding: '13px 4px',
                fontSize: '13.5px',
                color: 'oklch(85% 0.01 264)',
                borderBottom: '1px solid oklch(16% 0.01 264)',
                alignItems: 'center',
              }}
            >
              <div>{row.user}</div>
              <div style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'oklch(60% 0.02 264)' }}>
                {row.ip}
              </div>
              <div style={{ color: getStatusColor(row.status) }}>{getStatusLabel(row.status)}</div>
              <div style={{ color: 'oklch(55% 0.02 264)' }}>{row.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
