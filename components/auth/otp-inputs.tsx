'use client'

import { useRef } from 'react'

/** Props for {@link OtpInputs}. */
interface OtpInputsProps {
  digits: string[]
  onChange: (digits: string[]) => void
}

/**
 * Row of six single-digit inputs for entering an OTP code, with auto-advance
 * on entry, backspace-to-previous navigation, and paste support that fills
 * all boxes from a single clipboard string.
 * @param digits - Current digit values, one per input box.
 * @param onChange - Called with the updated digits array whenever it changes.
 */
export default function OtpInputs({ digits, onChange }: OtpInputsProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([])

  /** Moves focus to the input after index `i`, if it exists. */
  const focusNext = (i: number) => {
    const next = refs.current[i + 1]
    if (next) next.focus()
  }
  /** Moves focus to the input before index `i`, if it exists. */
  const focusPrev = (i: number) => {
    const prev = refs.current[i - 1]
    if (prev) prev.focus()
  }

  /** Handles a digit being typed into box `i`, keeping only the last numeric character. */
  const handleChange = (i: number, val: string) => {
    const char = val.replace(/[^0-9]/g, '').slice(-1)
    const next = [...digits]
    next[i] = char
    onChange(next)
    if (char) focusNext(i)
  }

  /** Handles Backspace on an empty box `i` by moving focus to the previous box. */
  const handleKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[i]) {
      focusPrev(i)
    }
  }

  /** Handles pasting a full (or partial) OTP code, distributing digits across all boxes. */
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 6)
    const next = [...digits]
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i] ?? ''
    }
    onChange(next)
    const lastFilled = Math.min(pasted.length, 5)
    refs.current[lastFilled]?.focus()
  }

  return (
    <div style={{ display: 'flex', gap: 'clamp(6px, 2vw, 10px)', marginBottom: '24px' }}>
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          style={{
            width: '100%',
            aspectRatio: '1',
            textAlign: 'center',
            background: 'var(--step-bg-input)',
            border: '1px solid var(--step-border-strong)',
            borderRadius: '10px',
            color: 'var(--step-text-primary)',
            fontSize: '22px',
            fontFamily: 'var(--font-jetbrains-mono)',
            fontWeight: 600,
            outline: 'none',
          }}
        />
      ))}
    </div>
  )
}
