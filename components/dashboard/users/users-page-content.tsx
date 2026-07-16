'use client'

import { useUser } from '@/contexts/auth/user-context'
import DashboardUsers from './dashboard-users'
import AdminUsersHome from './admin-users-home'

/** `/dashboard/users` page — renders the admin or developer variant depending on the current user's role. */
export default function UsersPageContent() {
  const { user } = useUser()
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      {user?.is_admin ? <AdminUsersHome /> : <DashboardUsers />}
    </div>
  )
}
