'use client'

import { forwardRef, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { inputStyle } from '@/components/auth/auth-styles'

interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Libellé accessible bilingue du bouton quand le mot de passe est masqué. */
  showLabel: string
  /** Libellé accessible bilingue du bouton quand le mot de passe est affiché. */
  hideLabel: string
}

/**
 * Champ mot de passe avec bouton afficher/masquer, utilisé par les formulaires `/auth/*`.
 * Transmet le `ref` de `react-hook-form` (`register(...)`) au champ natif.
 */
const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  { showLabel, hideLabel, style, ...props },
  ref
) {
  const [visible, setVisible] = useState(false)

  return (
    <div style={{ position: 'relative' }}>
      <input
        ref={ref}
        type={visible ? 'text' : 'password'}
        style={{ ...inputStyle, ...style, paddingRight: '44px' }}
        {...props}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? hideLabel : showLabel}
        style={{
          position: 'absolute',
          right: '14px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          color: 'var(--step-text-tertiary)',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  )
})

export default PasswordInput
