'use client'

import { useRef } from 'react'

interface OtpInputsProps {
  digits: string[]
  onChange: (digits: string[]) => void
}

export default function OtpInputs({ digits, onChange }: OtpInputsProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([])

  const focusNext = (i: number) => {
    const next = refs.current[i + 1]
    if (next) next.focus()
  }
  const focusPrev = (i: number) => {
    const prev = refs.current[i - 1]
    if (prev) prev.focus()
  }

  const handleChange = (i: number, val: string) => {
    const char = val.replace(/[^0-9]/g, '').slice(-1)
    const next = [...digits]
    next[i] = char
    onChange(next)
    if (char) focusNext(i)
  }

  const handleKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[i]) {
      focusPrev(i)
    }
  }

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
    <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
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
            background: '#0a0b0f',
            border: '1px solid oklch(30% 0.01 264)',
            borderRadius: '10px',
            color: 'oklch(96% 0.01 264)',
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
