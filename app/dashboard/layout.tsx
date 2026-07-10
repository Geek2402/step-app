import { UserProvider } from '@/contexts/auth/user-context'
import DashboardShell from '@/components/dashboard/layout/dashboard-shell'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <UserProvider>
      <DashboardShell>{children}</DashboardShell>
    </UserProvider>
  )
}