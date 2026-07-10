'use client'

import { useUser } from '@/contexts/auth/user-context'
import DashboardMetrics from './dashboard-metrics'
import AdminMetrics from './admin-metrics'

export default function MetricsPageContent() {
  const { user } = useUser()
  return user?.is_admin ? <AdminMetrics /> : <DashboardMetrics />
}
