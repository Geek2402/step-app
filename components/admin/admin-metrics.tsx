'use client'

import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { LOGIN_HISTORY, getStatusColor } from '@/lib/mock-data'
import StatCard from '@/components/ui/stat-card'

const ENDPOINT_PERF = [
  { name: 'POST /v1/otp/request', pct: '62%', time: '98ms' },
  { name: 'POST /v1/otp/verify', pct: '48%', time: '76ms' },
  { name: 'GET /v1/users', pct: '85%', time: '210ms' },
  { name: 'GET /v1/sessions', pct: '30%', time: '54ms' },
]

export default function AdminMetrics() {
  const { lang } = useLanguage()
  const t = DICT[lang].admin

  const stats = [
    { label: t.metricAvgResponse, value: '138ms' },
    { label: t.metricUptime, value: '99.97%' },
    { label: t.metricReqDay, value: '92.4k' },
    { label: t.metricErrorRate, value: '0.08%' },
  ]

  const getStatusLabel = (s: string) => {
    if (s === 'success') return t.statSucces
    if (s === 'otp_failed') return t.statEchec
    return t.statExpire
  }

  return (
    <div>
      <div style={{ fontSize: '24px', fontWeight: 700, color: 'oklch(97% 0.01 264)', marginBottom: '28px' }}>
        {t.platformMetrics}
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

      {/* Endpoint perf */}
      <div
        style={{
          background: '#0e0f16',
          border: '1px solid oklch(20% 0.01 264)',
          borderRadius: '14px',
          padding: '24px',
          marginBottom: '20px',
        }}
      >
        <div style={{ fontSize: '15px', fontWeight: 600, color: 'oklch(94% 0.01 264)', marginBottom: '16px' }}>
          {t.responseByEndpoint}
        </div>
        {ENDPOINT_PERF.map((e, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '14px' }}>
            <div
              style={{
                width: '220px',
                fontFamily: 'var(--font-jetbrains-mono)',
                fontSize: '13px',
                color: 'oklch(80% 0.02 264)',
                flexShrink: 0,
              }}
            >
              {e.name}
            </div>
            <div
              style={{
                flex: 1,
                height: '8px',
                background: 'oklch(20% 0.01 264)',
                borderRadius: '4px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: e.pct,
                  height: '100%',
                  background: 'linear-gradient(90deg, oklch(65% 0.18 30), oklch(70% 0.15 60))',
                }}
              />
            </div>
            <div
              style={{
                width: '60px',
                textAlign: 'right',
                fontFamily: 'var(--font-jetbrains-mono)',
                fontSize: '13px',
                color: 'oklch(70% 0.02 264)',
                flexShrink: 0,
              }}
            >
              {e.time}
            </div>
          </div>
        ))}
      </div>

      {/* Global login history */}
      <div
        style={{
          background: '#0e0f16',
          border: '1px solid oklch(20% 0.01 264)',
          borderRadius: '14px',
          padding: '24px',
        }}
      >
        <div style={{ fontSize: '15px', fontWeight: 600, color: 'oklch(94% 0.01 264)', marginBottom: '16px' }}>
          {t.globalLoginHistory}
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr 1fr 1fr 1fr',
            padding: '10px 4px',
            fontSize: '12px',
            color: 'oklch(50% 0.02 264)',
            borderBottom: '1px solid oklch(20% 0.01 264)',
          }}
        >
          <div>{t.colUser}</div>
          <div>{t.colApp}</div>
          <div>{t.colIp}</div>
          <div>{t.colStatus}</div>
          <div>{t.colDate}</div>
        </div>
        {LOGIN_HISTORY.map((row, i) => (
          <div
            key={i}
            style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr 1fr 1fr 1fr',
              padding: '13px 4px',
              fontSize: '13.5px',
              color: 'oklch(85% 0.01 264)',
              borderBottom: '1px solid oklch(16% 0.01 264)',
              alignItems: 'center',
            }}
          >
            <div>{row.user}</div>
            <div style={{ color: 'oklch(65% 0.02 264)' }}>{row.app}</div>
            <div style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'oklch(60% 0.02 264)' }}>
              {row.ip}
            </div>
            <div style={{ color: getStatusColor(row.status) }}>{getStatusLabel(row.status)}</div>
            <div style={{ color: 'oklch(55% 0.02 264)' }}>{row.date}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
