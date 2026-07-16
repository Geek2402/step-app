'use client'

import { createContext, useContext, useState } from 'react'
import type { Lang } from '@/lib/types'

/** Shape of the language context value exposed to consumers. */
interface LanguageContextValue {
  lang: Lang
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  toggleLang: () => {},
})

/**
 * Hook to read the current UI language and a function to toggle it.
 * @returns The current `lang` and `toggleLang` function from `LanguageContext`.
 */
export function useLanguage() {
  return useContext(LanguageContext)
}

/**
 * Determines the initial UI language on mount, reading the persisted
 * `step_lang` value from `localStorage` (falls back to `'en'` on the server
 * or when unset/invalid).
 * @returns The initial language (`'fr'` or `'en'`).
 */
function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  const stored = localStorage.getItem('step_lang')
  return stored === 'fr' ? 'fr' : 'en'
}

/**
 * Root client providers — currently supplies the `LanguageContext` used by
 * the FR/EN toggle, persisting the choice to `localStorage`.
 * @param children - The app content to render inside the provider.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang)

  /** Switches the current language between `fr` and `en` and persists the choice. */
  const toggleLang = () => {
    const next: Lang = lang === 'fr' ? 'en' : 'fr'
    localStorage.setItem('step_lang', next)
    setLang(next)
  }

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}
