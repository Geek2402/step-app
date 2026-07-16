'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from '@/contexts/auth/user-context'
import { authClient } from '@/lib/auth/client'
import { paths } from '@/paths'
import DashboardSidebar from '../layout/dashboard-sidebar'
import DashboardViewportGate from '../layout/dashboard-viewport-gate'

/**
 * Dashboard shell: redirects to `/auth/sign-in` if `GET /users/me` returns 401
 * (the user stays `null` after loading), otherwise renders the sidebar + content.
 *
 * `authClient.logout()` is called before the redirect to clear the `step_authenticated`
 * cookie (set during a session that's now invalid): without this, `proxy.ts` would still
 * see that cookie and redirect navigation back to `/dashboard`, causing a redirect
 * loop and a blank stuck page.
 *
 * The dashboard is desktop-first: below `lg` (1024px), `DashboardViewportGate` is shown
 * in place of the sidebar/content. Both blocks stay permanently mounted and are just
 * toggled via CSS (`hidden`/`flex` + `lg:`) rather than detected in JS — this avoids any
 * flash on load, at the cost of leaving `children` mounted (so its data-fetching, if any,
 * stays active) even when the screen is too small to display it.
 */
export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      authClient.logout().finally(() => router.replace(paths.auth.signIn))
    }
  }, [isLoading, user, router])

  if (isLoading || !user) {
    return null
  }

  return (
    <>
      <div className="flex lg:hidden">
        <DashboardViewportGate />
      </div>

      <div
        className="hidden lg:flex"
        style={{
          minHeight: '100vh',
          width: '100%',
          background: 'var(--step-bg-base)',
          color: 'var(--step-text-primary)',
        }}
      >
        <DashboardSidebar />
        <main
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            padding: '36px 48px',
            overflowY: 'auto',
          }}
        >
          {children}
        </main>
      </div>
    </>
  )
}
