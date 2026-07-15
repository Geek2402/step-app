'use client'

import { AppTokenProvider, useAppToken } from '@/contexts/app/app-token-context'
import AppTokenForm from './app-token-form'
import EndUsersList from './end-users-list'

/** Bascule entre le formulaire de token et la liste des end-users, selon l'app résolue dans le contexte. */
function DashboardUsersContent() {
  const { app } = useAppToken()
  return app ? <EndUsersList /> : <AppTokenForm />
}

export default function DashboardUsers() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <AppTokenProvider>
        <DashboardUsersContent />
      </AppTokenProvider>
    </div>
  )
}
