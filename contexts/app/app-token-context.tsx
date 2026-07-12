'use client'

import { createContext, useCallback, useContext, useState } from 'react'
import { appsClient } from '@/lib/apps/client'
import { useUser } from '@/contexts/auth/user-context'
import type { App } from '@/types/app'
import type { ApiErrorMessage } from '@/types/auth'

/**
 * Message renvoyé quand le token résout une app qui n'appartient pas à l'utilisateur —
 * volontairement identique à celui d'un token inconnu, pour ne pas révéler l'existence
 * d'une app appartenant à quelqu'un d'autre.
 */
const APP_NOT_FOUND_ERROR: ApiErrorMessage = { fr: 'Token invalide ou introuvable.', en: 'Invalid or unknown token.' }

interface AppTokenContextValue {
  /** App résolue à partir du token, ou `null` tant qu'aucun token valide n'a été fourni. */
  app: App | null
  token: string | null
  isLoading: boolean
  error: ApiErrorMessage | null
  /** Résout une app à partir de son token (`GET /v1/apps/by-token`) et la stocke dans le contexte. */
  lookup: (token: string) => Promise<void>
  /** Oublie l'app/le token courants pour revenir au formulaire de saisie. */
  reset: () => void
}

const AppTokenContext = createContext<AppTokenContextValue>({
  app: null,
  token: null,
  isLoading: false,
  error: null,
  lookup: async () => {},
  reset: () => {},
})

/** Donne accès à l'app résolue via son token sur la page `/dashboard/users`. */
export function useAppToken() {
  return useContext(AppTokenContext)
}

/**
 * Fournit l'app dont un développeur souhaite gérer les end-users, résolue via son token
 * secret (`X-App-Token`) plutôt que via son id — ce token n'est jamais persisté (ni
 * `localStorage`, ni cookie), il ne vit qu'en mémoire pour la durée de la session de navigation.
 */
export function AppTokenProvider({ children }: { children: React.ReactNode }) {
  const { user } = useUser()
  const [app, setApp] = useState<App | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<ApiErrorMessage | null>(null)

  const lookup = useCallback(
    async (candidateToken: string) => {
      setIsLoading(true)
      setError(null)
      const { data, error: apiError } = await appsClient.getByToken(candidateToken)
      setIsLoading(false)
      if (data) {
        const isOwner = data.owner_id === user?.id
        if (!isOwner && !user?.is_admin) {
          setApp(null)
          setToken(null)
          setError(APP_NOT_FOUND_ERROR)
          return
        }
        setApp(data)
        setToken(candidateToken)
        return
      }
      setApp(null)
      setToken(null)
      setError(apiError ?? null)
    },
    [user]
  )

  const reset = useCallback(() => {
    setApp(null)
    setToken(null)
    setError(null)
  }, [])

  return (
    <AppTokenContext.Provider value={{ app, token, isLoading, error, lookup, reset }}>
      {children}
    </AppTokenContext.Provider>
  )
}
