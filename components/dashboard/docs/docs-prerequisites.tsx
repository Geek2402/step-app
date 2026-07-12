'use client'

import Link from 'next/link'
import { paths } from '@/paths'

export interface DocsPrerequisitesProps {
  title: string
  bodyPrefix: string
  linkLabel: string
  bodySuffix: string
}

/** Contenu de la section "Prérequis" : il faut une app (et son token secret) avant d'intégrer Step. */
export function DocsPrerequisites({ title, bodyPrefix, linkLabel, bodySuffix }: DocsPrerequisitesProps) {
  return (
    <div className="step-card">
      <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--step-text-primary)', marginBottom: '12px' }}>
        {title}
      </div>
      <div style={{ fontSize: '14px', lineHeight: '1.7', color: 'var(--step-text-tertiary)' }}>
        {bodyPrefix}
        <Link href={paths.dashboard.createApp} style={{ color: 'var(--step-accent-indigo)', fontWeight: 600 }}>
          {linkLabel}
        </Link>
        {bodySuffix}
      </div>
    </div>
  )
}
