'use client'

import { useState } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { AppTokenProvider, useAppToken } from '@/contexts/app/app-token-context'
import AppTokenForm from './app-token-form'
import EndUsersList from './end-users-list'
import AdminUsers from './admin-users'

/** Which sub-view of the admin users page is currently displayed. */
type AdminUsersView = 'app' | 'platform'

/**
 * Content shown while the "app" view is active: the token form (once the app is
 * resolved, `EndUsersList` takes over), with a card next to it inviting the user to switch to
 * managing the platform's own users rather than a third-party app's.
 */
function AdminAppUsers({ onSwitchToPlatform }: { onSwitchToPlatform: () => void }) {
  const { lang } = useLanguage()
  const t = DICT[lang].admin
  const { app } = useAppToken()

  if (app) return <EndUsersList />

  return (
    <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div style={{ flex: '1 1 420px', minWidth: 0 }}>
        <AppTokenForm accent="admin" />
      </div>
      <div className="step-card" style={{ flex: '1 1 300px', maxWidth: '360px', padding: '24px' }}>
        <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--step-text-primary)', marginBottom: '8px' }}>
          {t.switchToPlatformTitle}
        </div>
        <div style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', marginBottom: '20px' }}>
          {t.switchToPlatformBody}
        </div>
        <button
          type="button"
          onClick={onSwitchToPlatform}
          className="btn-primary-admin"
          style={{ width: '100%', padding: '12px', fontSize: '14px', border: 'none', cursor: 'pointer' }}
        >
          {t.switchToPlatformCta}
        </button>
      </div>
    </div>
  )
}

/**
 * `/dashboard/users` page for an admin — toggles between managing a third-party app's users
 * (same components as the developer view, `AppTokenForm`/`EndUsersList`, amber accent)
 * and managing the Step platform's own accounts (`AdminUsers`).
 */
export default function AdminUsersHome() {
  const { lang } = useLanguage()
  const t = DICT[lang].admin
  const [view, setView] = useState<AdminUsersView>('app')

  if (view === 'platform') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
        <button
          type="button"
          onClick={() => setView('app')}
          style={{
            display: 'inline-block',
            alignSelf: 'flex-start',
            fontSize: '13.5px',
            fontWeight: 500,
            color: 'var(--step-text-secondary)',
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            marginBottom: '20px',
          }}
        >
          {t.backToAppLookupCta}
        </button>
        <AdminUsers />
      </div>
    )
  }

  return (
    <AppTokenProvider>
      <AdminAppUsers onSwitchToPlatform={() => setView('platform')} />
    </AppTokenProvider>
  )
}
