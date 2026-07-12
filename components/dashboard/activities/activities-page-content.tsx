'use client'

import { useUser } from '@/contexts/auth/user-context'
import DashboardActivities from './dashboard-activities'
import AdminMetrics from './admin-metrics'

export default function ActivitiesPageContent() {
  const { user } = useUser()
  return user?.is_admin ? <AdminMetrics /> : <DashboardActivities />
}
