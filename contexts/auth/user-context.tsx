'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { userClient } from '@/lib/user/client'
import { clearAccessToken } from '@/lib/api/http'
import { clearAuthCookie } from '@/lib/auth/client'
import type { User } from '@/types/user'

interface UserContextValue {
  user: User | null
  isLoading: boolean
  /** Recharge l'utilisateur courant via GET /v1/users/me. */
  refetch: () => Promise<void>
}

const UserContext = createContext<UserContextValue>({
  user: null,
  isLoading: true,
  refetch: async () => {},
})

/** Donne accès à l'utilisateur courant (ou `null` si non connecté). */
export function useUser() {
  return useContext(UserContext)
}

/**
 * Vérifie si un utilisateur est connecté en appelant GET /v1/users/me au montage.
 * Utilisé sur les routes `/auth/*` (voir `app/auth/layout.tsx`) — le verrouillage
 * effectif des routes est géré côté serveur par `proxy.ts`.
 */
export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const refetch = useCallback(async () => {
    setIsLoading(true)
    const { data } = await userClient.me()
    if (!data) {
      clearAccessToken()
      clearAuthCookie()
    }
    setUser(data ?? null)
    setIsLoading(false)
  }, [])

  useEffect(() => {
    let cancelled = false
    userClient.me().then(({ data }) => {
      if (cancelled) return
      if (!data) {
        clearAccessToken()
        clearAuthCookie()
      }
      setUser(data ?? null)
      setIsLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [])

  return <UserContext.Provider value={{ user, isLoading, refetch }}>{children}</UserContext.Provider>
}
