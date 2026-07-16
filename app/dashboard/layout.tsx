import { UserProvider } from '@/contexts/auth/user-context'
import DashboardShell from '@/components/dashboard/layout/dashboard-shell'

/**
 * Root layout for `/dashboard/*` routes — exposes the current user via
 * `UserProvider` and wraps content in the dashboard shell (sidebar + main area).
 * @param children - The nested route content to render inside the shell.
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <UserProvider>
      <DashboardShell>{children}</DashboardShell>
    </UserProvider>
  )
}