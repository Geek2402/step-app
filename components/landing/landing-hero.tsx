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

/**
 * Custom hook that types out and deletes a rotating list of phrases, like a typewriter.
 * Resets whenever the language changes.
 * @param phrases - The phrases to cycle through.
 * @param lang - Current language, used to detect a language change and reset the animation.
 * @returns The currently displayed (partial) text.
 */
function useTypewriter(phrases: string[], lang: string) {
  const [text, setText] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Reset the typewriter when the language changes — adjustment during render rather than
  // in an effect (avoids a cascading re-render triggered by a `setState` inside an effect).
  // The current timer is cleaned up by the main effect's cleanup below, since
  // `phrases` (and thus its deps) necessarily changes at the same time as `lang`.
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

/** Landing page hero section — animated typewriter headline, subtitle, and primary CTAs. */
export default function LandingHero() {
  const { lang } = useLanguage()
  const t = DICT[lang].landing
  const displayText = useTypewriter(t.phrases as string[], lang)
  const isAuthenticated = useIsAuthenticated()

  return (
    <div
      className="step-container relative"
      style={{
        paddingTop: 'clamp(56px, 11vw, 100px)',
        paddingBottom: 'clamp(48px, 9vw, 90px)',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-160px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'clamp(480px, 140vw, 900px)',
          height: 'clamp(240px, 45vw, 400px)',
          background: 'radial-gradient(ellipse at center, var(--step-indigo-glow), transparent 70%)',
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
            fontSize: '13.5px',
            color: 'var(--step-badge-text)',
            background: 'var(--step-badge-bg)',
            border: '1px solid var(--step-badge-border)',
            padding: '7px 16px',
            borderRadius: '100px',
          }}
        >
          {t.badge}
        </div>

        <h1
          style={{
            fontSize: 'clamp(32px, 6.5vw, 58px)',
            lineHeight: '1.15',
            color: 'var(--step-text-primary-strong)',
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
              background: 'var(--step-accent-indigo)',
              marginLeft: '4px',
              verticalAlign: 'middle',
              animation: 'caretBlink 1s step-end infinite',
            }}
          />
        </h1>

        <p
          style={{
            fontSize: 'clamp(15px, 2vw, 18px)',
            lineHeight: '1.7',
            color: 'var(--step-text-secondary)',
            maxWidth: '560px',
            margin: 0,
          }}
        >
          {t.heroBody}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px', marginTop: '8px' }}>
          {!isAuthenticated && (
            <Link
              href={paths.auth.signUp}
              style={{
                background: 'var(--step-gradient-primary)',
                color: 'var(--step-bg-base)',
                padding: 'clamp(13px, 2.5vw, 16px) clamp(22px, 5vw, 28px)',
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
              border: '1px solid var(--step-border-strong)',
              color: 'var(--step-text-primary)',
              padding: 'clamp(13px, 2.5vw, 16px) clamp(22px, 5vw, 28px)',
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
