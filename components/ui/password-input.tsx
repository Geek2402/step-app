'use client'

import { forwardRef, useState } from 'react'
import { EyeIcon, EyeSlashIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Libellé accessible du bouton quand le mot de passe est masqué. */
  showLabel: string
  /** Libellé accessible du bouton quand le mot de passe est affiché. */
  hideLabel: string
}

/**
 * Champ mot de passe avec bouton afficher/masquer — variante `.step-input` (dashboard) du
 * `PasswordInput` des pages `/auth/*`. Transmet le `ref` de `react-hook-form` (`register(...)`).
 */
const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  { showLabel, hideLabel, className, style, ...props },
  ref
) {
  const [visible, setVisible] = useState(false)

  return (
    <div style={{ position: 'relative' }}>
      <input
        ref={ref}
        type={visible ? 'text' : 'password'}
        className={cn('step-input', className)}
        style={{ width: '100%', paddingRight: '44px', ...style }}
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
        {visible ? <EyeSlashIcon size={17} /> : <EyeIcon size={17} />}
      </button>
    </div>
  )
})

export default PasswordInput
