'use client'

import { useUser } from '@/contexts/auth/user-context'
import DashboardUsers from './dashboard-users'
import AdminUsersHome from './admin-users-home'

export default function UsersPageContent() {
  const { user } = useUser()
  return user?.is_admin ? <AdminUsersHome /> : <DashboardUsers />
}
