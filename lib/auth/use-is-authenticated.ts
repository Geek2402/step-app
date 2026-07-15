'use client'

import { useState } from 'react'

/** Lit le cookie `step_authenticated` (posé par `authClient.verifyOtp`) sans appel réseau. */
function readAuthCookie(): boolean {
  if (typeof document === 'undefined') return false
  return document.cookie.split('; ').some((entry) => entry === 'step_authenticated=true')
}

/**
 * Indique si une session existe côté client, à partir du cookie `step_authenticated` —
 * utilisé sur les pages publiques (landing) pour adapter les CTAs sans requête réseau.
 */
export function useIsAuthenticated(): boolean {
  const [isAuthenticated] = useState(readAuthCookie)
  return isAuthenticated
}
