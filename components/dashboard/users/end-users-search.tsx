'use client'

import { MagnifyingGlassIcon } from '@phosphor-icons/react'

/** Props for {@link EndUsersSearch}. */
export interface EndUsersSearchProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
}

/** Live search bar (first name, last name, or email) above the end-users list. */
export function EndUsersSearch({ value, onChange, placeholder }: EndUsersSearchProps) {
  return (
    <div style={{ position: 'relative', marginBottom: '20px', maxWidth: '360px' }}>
      <MagnifyingGlassIcon
        size={16}
        style={{
          position: 'absolute',
          left: '14px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--step-text-faint)',
          pointerEvents: 'none',
        }}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="step-input"
        style={{ width: '100%', paddingLeft: '38px' }}
      />
    </div>
  )
}
