'use client'

import { forwardRef, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { inputStyle } from '@/components/auth/auth-styles'

interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Bilingual accessible label for the button when the password is hidden. */
  showLabel: string
  /** Bilingual accessible label for the button when the password is shown. */
  hideLabel: string
}

/**
 * Password field with a show/hide button, used by the `/auth/*` forms.
 * Forwards the `react-hook-form` `ref` (`register(...)`) to the native field.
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
