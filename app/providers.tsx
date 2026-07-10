'use client'

import { createContext, useContext, useState } from 'react'
import type { Lang } from '@/lib/types'

interface LanguageContextValue {
  lang: Lang
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  toggleLang: () => {},
})

export function useLanguage() {
  return useContext(LanguageContext)
}

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  const stored = localStorage.getItem('step_lang')
  return stored === 'fr' ? 'fr' : 'en'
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
