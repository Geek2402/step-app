'use client'

import { useEffect } from 'react'

/**
 * Sets `document.title` on the client. `app/*` pages remain server-only, so a bilingual
 * title that reacts to a language change (client-side state, no navigation) must be set here.
 */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}
