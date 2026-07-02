import type { ReactNode } from 'react'

interface CodeBlockProps {
  children: ReactNode
}

export default function CodeBlock({ children }: CodeBlockProps) {
  return (
    <div
      style={{
        background: '#0a0b0f',
        borderRadius: '10px',
        padding: '16px 18px',
        fontFamily: 'var(--font-jetbrains-mono)',
        fontSize: '13.5px',
        color: 'oklch(80% 0.02 264)',
        lineHeight: '1.9',
      }}
    >
      {children}
    </div>
  )
}
