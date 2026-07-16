'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import DashboardApps from './dashboard-apps'
import { AdminAllApps } from './admin-all-apps'

/** Which apps list an admin is viewing: their own apps, or every app on the platform. */
type AppsTab = 'mine' | 'all'

/** Delay (ms) before the search input value is committed and triggers a fetch. */
const SEARCH_DEBOUNCE_MS = 300

/**
 * `/dashboard/apps` page for an admin — toggles between "My apps" (same components and actions
 * as a developer, `DashboardApps`) and "All apps" (full list, "disable" action only).
 * Live search by app name is only wired up in "All apps" mode.
 */
export default function AdminApps() {
  const { lang } = useLanguage()
  const t = DICT[lang].admin

  const [tab, setTab] = useState<AppsTab>('mine')
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const handle = setTimeout(() => setSearch(searchInput.trim()), SEARCH_DEBOUNCE_MS)
    return () => clearTimeout(handle)
  }, [searchInput])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap',
          marginBottom: '28px',
        }}
      >
        <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--step-text-primary-strong)' }}>{t.appMgmt}</div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', width: '260px', maxWidth: '100%' }}>
            <MagnifyingGlassIcon
              size={16}
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--step-text-faint)',
                pointerEvents: 'none',
              }}
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={t.appsSearchPlaceholder}
              disabled={tab === 'mine'}
              className="step-input"
              style={{ width: '100%', paddingLeft: '38px', opacity: tab === 'mine' ? 0.5 : 1 }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              border: '1px solid var(--step-border-strong)',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <button type="button" onClick={() => setTab('mine')} style={tabButtonStyle(tab === 'mine')}>
              {t.myAppsTab}
            </button>
            <button type="button" onClick={() => setTab('all')} style={tabButtonStyle(tab === 'all')}>
              {t.allAppsTab}
            </button>
          </div>
        </div>
      </div>

      {/*
        `minHeight: 0` is essential here: this wrapper is a flex item of the
        flex-column container above. By default a flex item has `min-height: auto` (= the size of
        its content), which prevents it from truly filling the space given by `flex: 1`
        (flexbug #1: https://github.com/philipwalton/flexbugs#flexbug-1). Without this reset,
        `DashboardApps`/`AdminAllApps` — which rely on `minHeight: '100%'` to push
        their pagination to the bottom — never find a defined height to latch onto.
      */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        {tab === 'mine' ? <DashboardApps /> : <AdminAllApps search={search} />}
      </div>
    </div>
  )
}

/**
 * Style for a tab toggle button.
 * @param active - Whether this tab is the currently selected one.
 * @returns Inline style object for the button.
 */
function tabButtonStyle(active: boolean): CSSProperties {
  return {
    padding: '9px 16px',
    fontSize: '13.5px',
    fontWeight: 600,
    cursor: 'pointer',
    border: 'none',
    background: active ? 'var(--step-gradient-admin)' : 'transparent',
    color: active ? 'var(--step-bg-base)' : 'var(--step-text-secondary)',
    whiteSpace: 'nowrap',
  }
}
