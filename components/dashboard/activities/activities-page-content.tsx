'use client'

import { useUser } from '@/contexts/auth/user-context'
import DashboardActivities from './dashboard-activities'
import AdminActivitiesHome from './admin-activities-home'

/**
 * Entry point for the `/dashboard/activities` route.
 * Renders the admin activities overview for admin users, or the developer
 * activity log view otherwise.
 */
export default function ActivitiesPageContent() {
  const { user } = useUser()
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      {user?.is_admin ? <AdminActivitiesHome /> : <DashboardActivities />}
    </div>
  )
}
