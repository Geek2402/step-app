'use client'

import { useUser } from '@/contexts/auth/user-context'
import DashboardApps from './dashboard-apps'
import AdminApps from './admin-apps'

export default function AppsPageContent() {
  const { user } = useUser()
  return user?.is_admin ? <AdminApps /> : <DashboardApps />
}
