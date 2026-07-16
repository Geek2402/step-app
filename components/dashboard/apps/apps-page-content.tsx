'use client'

import { useUser } from '@/contexts/auth/user-context'
import DashboardApps from './dashboard-apps'
import AdminApps from './admin-apps'

/**
 * Entry point for the `/dashboard/apps` route.
 * Renders the admin apps view for admin users, or the developer apps view otherwise.
 */
export default function AppsPageContent() {
  const { user } = useUser()
  return user?.is_admin ? <AdminApps /> : <DashboardApps />
}
