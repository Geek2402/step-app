'use client'

import { useEffect } from 'react'

/**
 * Définit `document.title` côté client. Les pages `app/*` restent server-only, donc un titre
 * bilingue qui réagit au changement de langue (état client, sans navigation) doit être posé ici.
 */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}
