'use client'

import { useState } from 'react'

/** Reads the `step_authenticated` cookie (set by `authClient.verifyOtp`) without a network call. */
function readAuthCookie(): boolean {
  if (typeof document === 'undefined') return false
  return document.cookie.split('; ').some((entry) => entry === 'step_authenticated=true')
}

/**
 * Indicates whether a session exists client-side, based on the `step_authenticated` cookie —
 * used on public pages (landing) to adapt CTAs without a network request.
 */
export function useIsAuthenticated(): boolean {
  const [isAuthenticated] = useState(readAuthCookie)
  return isAuthenticated
}
