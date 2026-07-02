'use client'

import { createContext, useContext, useState } from 'react'
import type { Lang } from '@/lib/types'

interface LanguageContextValue {
  lang: Lang
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'fr',
  toggleLang: () => {},
})

export function useLanguage() {
  return useContext(LanguageContext)
}

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'fr'
  const stored = localStorage.getItem('step_lang')
  return stored === 'en' ? 'en' : 'fr'
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang)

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
