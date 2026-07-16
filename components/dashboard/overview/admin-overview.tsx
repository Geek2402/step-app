'use client'

import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { CHART_DATA_ADMIN } from '@/lib/mock-data'
import StatCard from '@/components/ui/stat-card'
import BarChart from '@/components/ui/bar-chart'

/** Amber/orange gradient used for the admin API activity bar chart. */
const ADMIN_GRADIENT = 'linear-gradient(180deg, oklch(65% 0.18 30), oklch(45% 0.13 30))'

/** Dot colors for the recent activity feed, one per activity entry. */
const ACTIVITY_COLORS = [
  'oklch(70% 0.15 145)',
  'oklch(65% 0.18 30)',
  'oklch(70% 0.15 60)',
  'oklch(70% 0.15 145)',
]

/** Admin dashboard "Overview" page: platform-wide stats, API activity chart, and recent activity feed. */
export default function AdminOverview() {
  const { lang } = useLanguage()
  const t = DICT[lang].admin

  const stats = [
    { label: t.stat1Label, value: '4', delta: t.stat1Delta, deltaColor: 'oklch(70% 0.15 145)' },
    { label: t.stat2Label, value: '3,649', delta: t.stat2Delta, deltaColor: 'oklch(70% 0.15 145)' },
    { label: t.stat3Label, value: '18,204', delta: t.stat3Delta, deltaColor: 'oklch(70% 0.15 145)' },
    { label: t.stat4Label, value: '0', delta: t.allGood, deltaColor: 'oklch(70% 0.15 145)' },
  ]

  const bars = CHART_DATA_ADMIN.map((v, i) => ({ height: v + '%', label: t.dayLabels[i] ?? '' }))

  const activities = [
    { text: t.act1, time: t.act1Time, color: ACTIVITY_COLORS[0] },
    { text: t.act2, time: t.act2Time, color: ACTIVITY_COLORS[1] },
    { text: t.act3, time: t.act3Time, color: ACTIVITY_COLORS[2] },
    { text: t.act4, time: t.act4Time, color: ACTIVITY_COLORS[3] },
  ]

  return (
    <div>
      <div style={{ fontSize: '24px', fontWeight: 700, color: 'oklch(97% 0.01 264)', marginBottom: '6px' }}>
        {t.overview}
      </div>
      <div style={{ fontSize: '14px', color: 'oklch(55% 0.02 264)', marginBottom: '28px' }}>
        {t.overviewSubtitle}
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
            {t.apiChartTitle}
          </div>
          <BarChart bars={bars} gradient={ADMIN_GRADIENT} />
        </div>

        {/* Recent activity */}
        <div
          style={{
            background: '#0e0f16',
            border: '1px solid oklch(20% 0.01 264)',
            borderRadius: '14px',
            padding: '24px',
          }}
        >
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'oklch(94% 0.01 264)', marginBottom: '18px' }}>
            {t.recentActivity}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {activities.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: a.color,
                    marginTop: '6px',
                    flexShrink: 0,
                  }}
                />
                <div>
                  <div style={{ fontSize: '13.5px', color: 'oklch(88% 0.01 264)' }}>{a.text}</div>
                  <div style={{ fontSize: '12px', color: 'oklch(48% 0.02 264)', marginTop: '2px' }}>
                    {a.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
