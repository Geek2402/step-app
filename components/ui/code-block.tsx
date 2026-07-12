import type { ReactNode } from 'react'

interface CodeBlockProps {
  children: ReactNode
}

export default function CodeBlock({ children }: CodeBlockProps) {
  return (
    <div
      style={{
        background: 'var(--step-bg-base)',
        border: '1px solid var(--step-border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '16px 18px',
        fontFamily: 'var(--font-jetbrains-mono)',
        fontSize: '13.5px',
        color: 'var(--step-text-secondary)',
        lineHeight: '1.9',
        overflowX: 'auto',
      }}
    >
      {children}
    </div>
  )
}
