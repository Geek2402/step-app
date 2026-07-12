'use client'

import { ArrowSquareOutIcon } from '@phosphor-icons/react'

export interface SwaggerBannerProps {
  text: string
  ctaLabel: string
}

/**
 * Bannière visible en permanence sur `/dashboard/docs`, pointant vers la doc Swagger complète
 * du backend (`${NEXT_PUBLIC_BACKEND_URL}/docs`) pour qui préfère l'explorer directement.
 */
export function SwaggerBanner({ text, ctaLabel }: SwaggerBannerProps) {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? ''

  return (
    <a
      href={`${backendUrl}/docs`}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        flexWrap: 'wrap',
        padding: '14px 20px',
        marginBottom: '24px',
        background: 'color-mix(in oklch, var(--step-accent-cyan) 10%, var(--step-bg-card))',
        border: '1px solid color-mix(in oklch, var(--step-accent-cyan) 30%, var(--step-border-default))',
        borderRadius: 'var(--radius-lg)',
        textDecoration: 'none',
      }}
    >
      <span style={{ fontSize: '13.5px', color: 'var(--step-text-secondary)' }}>{text}</span>
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '13.5px',
          fontWeight: 600,
          color: 'var(--step-accent-cyan)',
          flexShrink: 0,
        }}
      >
        {ctaLabel}
        <ArrowSquareOutIcon size={15} />
      </span>
    </a>
  )
}
