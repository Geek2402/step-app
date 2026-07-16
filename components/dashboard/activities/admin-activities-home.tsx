'use client'

import { useState } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { AppTokenProvider, useAppToken } from '@/contexts/app/app-token-context'
import AppTokenForm from '@/components/dashboard/users/app-token-form'
import ActivityLogList from './activity-log-list'
import AdminUserAuditLogs from './admin-user-audit-logs'

/** Which activities view the admin is currently looking at: a third-party app's logs, or the platform's own user logs. */
type AdminActivitiesView = 'app' | 'platform'

/**
 * Content shown while the "app" view is active: the token form (once the app is
 * resolved, `ActivityLogList` takes over), with a card next to it inviting the user to switch to
 * the platform's own user logs rather than a third-party app's.
 */
function AdminAppActivities({ onSwitchToPlatform }: { onSwitchToPlatform: () => void }) {
  const { lang } = useLanguage()
  const t = DICT[lang].admin
  const dev = DICT[lang].dev
  const { app } = useAppToken()

  if (app) return <ActivityLogList />

  return (
    <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div style={{ flex: '1 1 420px', minWidth: 0 }}>
        <AppTokenForm accent="admin" title={dev.activitiesTokenFormTitle} subtitle={dev.activitiesTokenFormSubtitle} />
      </div>
      <div className="step-card" style={{ flex: '1 1 300px', maxWidth: '360px', padding: '24px' }}>
        <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--step-text-primary)', marginBottom: '8px' }}>
          {t.switchToUserLogsTitle}
        </div>
        <div style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', marginBottom: '20px' }}>
          {t.switchToUserLogsBody}
        </div>
        <button
          type="button"
          onClick={onSwitchToPlatform}
          className="btn-primary-admin"
          style={{ width: '100%', padding: '12px', fontSize: '14px', border: 'none', cursor: 'pointer' }}
        >
          {t.switchToUserLogsCta}
        </button>
      </div>
    </div>
  )
}

/**
 * `/dashboard/activities` page for an admin — toggles between a third-party app's logs (same
 * components as the developer view, `AppTokenForm`/`ActivityLogList`, amber accent) and the
 * Step platform's own user logs (`AdminUserAuditLogs`).
 */
export default function AdminActivitiesHome() {
  const { lang } = useLanguage()
  const t = DICT[lang].admin
  const [view, setView] = useState<AdminActivitiesView>('app')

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
          {t.backToAppLogsCta}
        </button>
        <AdminUserAuditLogs />
      </div>
    )
  }

  return (
    <AppTokenProvider>
      <AdminAppActivities onSwitchToPlatform={() => setView('platform')} />
    </AppTokenProvider>
  )
}
