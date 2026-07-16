'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { userClient } from '@/lib/user/client'
import { clearAccessToken } from '@/lib/api/http'
import { clearAuthCookie } from '@/lib/auth/client'
import type { User } from '@/types/user'

interface UserContextValue {
  /** Currently signed-in user, or `null` if not signed in. */
  user: User | null
  /** Whether the initial `GET /v1/users/me` check (or a `refetch`) is in flight. */
  isLoading: boolean
  /** Reloads the current user via GET /v1/users/me. */
  refetch: () => Promise<void>
}

const UserContext = createContext<UserContextValue>({
  user: null,
  isLoading: true,
  refetch: async () => {},
})

/** Gives access to the current user (or `null` if not signed in). */
export function useUser() {
  return useContext(UserContext)
}

/**
 * Checks whether a user is signed in by calling GET /v1/users/me on mount.
 * Used on `/auth/*` routes (see `app/auth/layout.tsx`) — the actual
 * route locking is handled server-side by `proxy.ts`.
 */
export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  /** Reloads the current user and clears the local session if it's no longer valid. */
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
