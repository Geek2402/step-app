'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { useIsAuthenticated } from '@/lib/auth/use-is-authenticated'

import { paths } from '@/paths'

const TYPE_SPEED = 55
const DELETE_SPEED = 30
const HOLD_MS = 1600
const GAP_MS = 400

function useTypewriter(phrases: string[], lang: string) {
  const [text, setText] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Reset le typewriter quand la langue change — ajustement pendant le rendu plutôt que
  // dans un effet (évite un re-render en cascade déclenché par un `setState` dans un effet).
  // Le timer en cours est nettoyé par le cleanup de l'effet principal ci-dessous, puisque
  // `phrases` (donc ses deps) change forcément en même temps que `lang`.
  const [prevLang, setPrevLang] = useState(lang)
  if (lang !== prevLang) {
    setPrevLang(lang)
    setText('')
    setPhraseIdx(0)
    setDeleting(false)
  }

  useEffect(() => {
    const phrase = phrases[phraseIdx % phrases.length] ?? ''

    if (!deleting) {
      if (text.length < phrase.length) {
        timerRef.current = setTimeout(() => {
          setText(phrase.slice(0, text.length + 1))
        }, TYPE_SPEED)
      } else {
        timerRef.current = setTimeout(() => setDeleting(true), HOLD_MS)
      }
    } else {
      if (text.length > 0) {
        timerRef.current = setTimeout(() => setText(text.slice(0, -1)), DELETE_SPEED)
      } else {
        timerRef.current = setTimeout(() => {
          setDeleting(false)
          setPhraseIdx((i) => i + 1)
        }, GAP_MS)
      }
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [text, deleting, phraseIdx, phrases])

  return text
}

export default function LandingHero() {
  const { lang } = useLanguage()
  const t = DICT[lang].landing
  const displayText = useTypewriter(t.phrases as string[], lang)
  const isAuthenticated = useIsAuthenticated()

  return (
    <div
      style={{
        position: 'relative',
        padding: '100px 64px 90px',
        textAlign: 'center',
        overflow: 'hidden',
        maxWidth: '1440px',
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-160px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '900px',
          height: '400px',
          background: 'radial-gradient(ellipse at center, oklch(45% 0.16 275 / 0.35), transparent 70%)',
          filter: 'blur(10px)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '28px',
        }}
      >
        <div
          style={{
            fontSize: '14px',
            color: 'oklch(75% 0.14 275)',
            background: 'oklch(24% 0.05 275 / 0.5)',
            border: '1px solid oklch(40% 0.1 275 / 0.6)',
            padding: '7px 16px',
            borderRadius: '100px',
          }}
        >
          {t.badge}
        </div>

        <h1
          style={{
            fontSize: '58px',
            lineHeight: '1.15',
            color: 'oklch(97% 0.01 264)',
            margin: 0,
            fontWeight: 700,
            maxWidth: '820px',
            minHeight: '1.15em',
          }}
        >
          {displayText}
          <span
            style={{
              display: 'inline-block',
              width: '3px',
              height: '0.9em',
              background: 'oklch(68% 0.19 275)',
              marginLeft: '4px',
              verticalAlign: 'middle',
              animation: 'caretBlink 1s step-end infinite',
            }}
          />
        </h1>

        <p
          style={{
            fontSize: '18px',
            lineHeight: '1.7',
            color: 'oklch(65% 0.02 264)',
            maxWidth: '560px',
            margin: 0,
          }}
        >
          {t.heroBody}
        </p>

        <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
          {!isAuthenticated && (
            <Link
              href={paths.auth.signUp}
              style={{
                background: 'linear-gradient(135deg, oklch(68% 0.19 275), oklch(65% 0.16 300))',
                color: '#0a0b0f',
                padding: '16px 28px',
                borderRadius: '100px',
                fontWeight: 600,
                fontSize: '16px',
                textDecoration: 'none',
              }}
            >
              {t.cta1}
            </Link>
          )}
          <Link
            href={paths.dashboard.docs}
            style={{
              border: '1px solid oklch(32% 0.01 264)',
              color: 'oklch(90% 0.01 264)',
              padding: '16px 28px',
              borderRadius: '100px',
              fontSize: '16px',
              background: 'transparent',
              cursor: 'pointer',
              textDecoration: 'none',
            }}
          >
            {t.cta2}
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes caretBlink {
          0%, 45% { opacity: 1; }
          50%, 95% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
