'use client'

import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { AppTokenProvider, useAppToken } from '@/contexts/app/app-token-context'
import AppTokenForm from '@/components/dashboard/users/app-token-form'
import ActivityLogList from './activity-log-list'

/** Switches between the token form and the activities list, depending on the app resolved in the context. */
function DashboardActivitiesContent() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev
  const { app } = useAppToken()
  return app ? <ActivityLogList /> : <AppTokenForm title={t.activitiesTokenFormTitle} subtitle={t.activitiesTokenFormSubtitle} />
}

/** Page `/dashboard/activities` (non-admin): activities of an app's end-users, resolved via its secret token. */
export default function DashboardActivities() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <AppTokenProvider>
        <DashboardActivitiesContent />
      </AppTokenProvider>
    </div>
  )
}