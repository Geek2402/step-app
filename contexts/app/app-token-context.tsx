'use client'

import { createContext, useCallback, useContext, useState } from 'react'
import { appsClient } from '@/lib/apps/client'
import { useUser } from '@/contexts/auth/user-context'
import type { App } from '@/types/app'
import type { ApiErrorMessage } from '@/types/auth'

/**
 * Message returned when the token resolves to an app that doesn't belong to the user —
 * intentionally identical to the one for an unknown token, so as not to reveal the existence
 * of an app belonging to someone else.
 */
const APP_NOT_FOUND_ERROR: ApiErrorMessage = { fr: 'Token invalide ou introuvable.', en: 'Invalid or unknown token.' }

interface AppTokenContextValue {
  /** App resolved from the token, or `null` as long as no valid token has been provided. */
  app: App | null
  /** Raw token currently resolved, or `null` if none. */
  token: string | null
  /** Whether a `lookup` call is in flight. */
  isLoading: boolean
  /** Bilingual error from the last failed `lookup` call, or `null`. */
  error: ApiErrorMessage | null
  /** Resolves an app from its token (`GET /v1/apps/by-token`) and stores it in the context. */
  lookup: (token: string) => Promise<void>
  /** Forgets the current app/token to go back to the input form. */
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

/** Gives access to the app resolved via its token on the `/dashboard/users` page. */
export function useAppToken() {
  return useContext(AppTokenContext)
}

/**
 * Provides the app whose end-users a developer wants to manage, resolved via its
 * secret token (`X-App-Token`) rather than its id — this token is never persisted (neither
 * `localStorage` nor a cookie), it only lives in memory for the duration of the browsing session.
 */
export function AppTokenProvider({ children }: { children: React.ReactNode }) {
  const { user } = useUser()
  const [app, setApp] = useState<App | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<ApiErrorMessage | null>(null)

  /**
   * Resolves the app matching `candidateToken` and stores it in state, rejecting apps that
   * don't belong to the current user (unless the user is an admin).
   * @param candidateToken - App token to resolve.
   */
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

  /** Clears the resolved app, token, and error, returning to the token input state. */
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
