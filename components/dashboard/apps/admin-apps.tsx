'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import DashboardApps from './dashboard-apps'
import { AdminAllApps } from './admin-all-apps'

type AppsTab = 'mine' | 'all'

const SEARCH_DEBOUNCE_MS = 300

/**
 * Page `/dashboard/apps` pour un admin — bascule entre "Mes apps" (mêmes composants et actions
 * qu'un développeur, `DashboardApps`) et "Toutes les apps" (liste complète, action "disable" seule).
 * La recherche live par nom d'app n'est câblée que sur le mode "Toutes les apps".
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
        `minHeight: 0` est indispensable ici : ce wrapper est un flex item du conteneur
        flex-column ci-dessus. Par défaut un flex item a `min-height: auto` (= la taille de
        son contenu), ce qui l'empêche de vraiment épouser l'espace donné par `flex: 1`
        (flexbug #1 : https://github.com/philipwalton/flexbugs#flexbug-1). Sans ce reset,
        `DashboardApps`/`AdminAllApps` — qui comptent sur `minHeight: '100%'` pour pousser
        leur pagination en bas — ne trouvent jamais de hauteur définie à quoi se raccrocher.
      */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        {tab === 'mine' ? <DashboardApps /> : <AdminAllApps search={search} />}
      </div>
    </div>
  )
}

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
