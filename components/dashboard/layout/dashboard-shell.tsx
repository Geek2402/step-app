'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from '@/contexts/auth/user-context'
import { authClient } from '@/lib/auth/client'
import { paths } from '@/paths'
import DashboardSidebar from '../layout/dashboard-sidebar'
import DashboardViewportGate from '../layout/dashboard-viewport-gate'

/**
 * Coquille du dashboard : redirige vers `/auth/sign-in` si `GET /users/me` renvoie 401
 * (l'utilisateur reste `null` après le chargement), sinon affiche la sidebar + le contenu.
 *
 * `authClient.logout()` est appelé avant la redirection pour nettoyer le cookie
 * `step_authenticated` (posé lors d'une session désormais invalide) : sans ça, `proxy.ts`
 * verrait encore ce cookie et renverrait la navigation vers `/dashboard`, provoquant une
 * boucle de redirection et une page bloquée blanche.
 *
 * Le dashboard est desktop-first : en dessous de `lg` (1024px), `DashboardViewportGate`
 * est affiché à la place de la sidebar/du contenu. Les deux blocs restent montés en
 * permanence et sont juste basculés en CSS (`hidden`/`flex` + `lg:`) plutôt que détectés
 * en JS — ça évite tout flash au chargement, au prix de laisser `children` monté (donc son
 * éventuel data-fetching actif) même quand l'écran est trop petit pour l'afficher.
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
