'use client'

import Link from 'next/link'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { DEV_APPS, CHART_DATA_DEV, getAppStatusColor } from '@/lib/mock-data'
import { paths } from '@/paths'
import StatCard from '@/components/ui/stat-card'
import BarChart from '@/components/ui/bar-chart'

/** Indigo/violet gradient used for the developer logins bar chart. */
const DEV_GRADIENT = 'linear-gradient(180deg, oklch(68% 0.19 275), oklch(50% 0.15 280))'

/** Developer dashboard "Overview" page: account stats, logins chart, and a preview of the user's apps. */
export default function DashboardOverview() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev

  const stats = [
    { label: t.stat1Label, value: '4', delta: t.stat1Delta, deltaColor: 'oklch(70% 0.15 145)' },
    { label: t.stat2Label, value: '3,649', delta: t.stat2Delta, deltaColor: 'oklch(70% 0.15 145)' },
    { label: t.stat3Label, value: '892', delta: '+4.2%', deltaColor: 'oklch(70% 0.15 145)' },
    { label: t.stat4Label, value: '98.7%', delta: '-0.1%', deltaColor: 'oklch(65% 0.15 30)' },
  ]

  const bars = CHART_DATA_DEV.map((v, i) => ({ height: v + '%', label: t.dayLabels[i] ?? '' }))
  const appsMini = DEV_APPS.slice(0, 3)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'oklch(97% 0.01 264)' }}>
            {t.overview}
          </div>
          <div style={{ fontSize: '14px', color: 'oklch(55% 0.02 264)', marginTop: '4px' }}>
            {t.overviewSubtitle}
          </div>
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
            border: 'none',
            cursor: 'pointer',
            textDecoration: 'none',
            display: 'inline-block',
          }}
        >
          {t.newApp}
        </Link>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
          marginBottom: '32px',
        }}
      >
        {stats.map((s, i) => (
          <StatCard key={i} label={s.label} value={s.value} delta={s.delta} deltaColor={s.deltaColor} />
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '20px' }}>
        {/* Chart */}
        <div
          style={{
            background: '#0e0f16',
            border: '1px solid oklch(20% 0.01 264)',
            borderRadius: '14px',
            padding: '24px',
          }}
        >
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'oklch(94% 0.01 264)', marginBottom: '18px' }}>
            {t.loginsChartTitle}
          </div>
          <BarChart bars={bars} gradient={DEV_GRADIENT} />
        </div>

        {/* Mini apps list */}
        <div
          style={{
            background: '#0e0f16',
            border: '1px solid oklch(20% 0.01 264)',
            borderRadius: '14px',
            padding: '24px',
          }}
        >
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'oklch(94% 0.01 264)', marginBottom: '18px' }}>
            {t.yourApps}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {appsMini.map((app) => (
              <div key={app.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: getAppStatusColor(app.disabled, app.isTest),
                    }}
                  />
                  <div style={{ fontSize: '14px', color: 'oklch(90% 0.01 264)' }}>{app.name}</div>
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: 'oklch(55% 0.02 264)',
                    fontFamily: 'var(--font-jetbrains-mono)',
                  }}
                >
                  {app.users} {t.usersWord}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
