'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from '@/contexts/auth/user-context'
import { authClient } from '@/lib/auth/client'
import { paths } from '@/paths'
import DashboardSidebar from '../layout/dashboard-sidebar'

/**
 * Coquille du dashboard : redirige vers `/auth/sign-in` si `GET /users/me` renvoie 401
 * (l'utilisateur reste `null` après le chargement), sinon affiche la sidebar + le contenu.
 *
 * `authClient.logout()` est appelé avant la redirection pour nettoyer le cookie
 * `step_authenticated` (posé lors d'une session désormais invalide) : sans ça, `proxy.ts`
 * verrait encore ce cookie et renverrait la navigation vers `/dashboard`, provoquant une
 * boucle de redirection et une page bloquée blanche.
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
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        width: '100%',
        background: '#0a0b0f',
        color: 'oklch(90% 0.01 264)',
      }}
    >
      <DashboardSidebar />
      <main style={{ flex: 1, padding: '36px 48px', overflowY: 'auto' }}>{children}</main>
    </div>
  )
}
