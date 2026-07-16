import type { ReactNode } from 'react'

interface CodeBlockProps {
  /** Code/text content to render inside the block. */
  children: ReactNode
}

/** Monospace code/data block styled with the Step design system. */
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
