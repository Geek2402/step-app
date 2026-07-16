'use client'

import { useUser } from '@/contexts/auth/user-context'
import DashboardOverview from './dashboard-overview'
import AdminOverview from './admin-overview'

/** Renders the admin or developer overview page depending on the current user's role. */
export default function OverviewPageContent() {
  const { user } = useUser()
  return user?.is_admin ? <AdminOverview /> : <DashboardOverview />
}
