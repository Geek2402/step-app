'use client'

import { useUser } from '@/contexts/auth/user-context'
import DashboardUsers from './dashboard-users'
import AdminUsers from './admin-users'

export default function UsersPageContent() {
  const { user } = useUser()
  return user?.is_admin ? <AdminUsers /> : <DashboardUsers />
}
