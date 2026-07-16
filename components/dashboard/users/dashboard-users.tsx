'use client'

import { AppTokenProvider, useAppToken } from '@/contexts/app/app-token-context'
import AppTokenForm from './app-token-form'
import EndUsersList from './end-users-list'

/** Switches between the token form and the end-users list, depending on the app resolved in the context. */
function DashboardUsersContent() {
  const { app } = useAppToken()
  return app ? <EndUsersList /> : <AppTokenForm />
}

/** Page `/dashboard/users` for a developer — wraps the content in an `AppTokenProvider`. */
export default function DashboardUsers() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <AppTokenProvider>
        <DashboardUsersContent />
      </AppTokenProvider>
    </div>
  )
}
