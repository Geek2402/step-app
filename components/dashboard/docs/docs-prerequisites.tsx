'use client'

import Link from 'next/link'
import { paths } from '@/paths'
import { accentColor, type Accent } from '@/lib/ui/accent'

export interface DocsPrerequisitesProps {
  title: string
  bodyPrefix: string
  linkLabel: string
  bodySuffix: string
  /** Accent of the link to app creation — `dev` (indigo, default) or `admin` (amber). */
  accent?: Accent
}

/** Content of the "Prerequisites" section: you need an app (and its secret token) before integrating Step. */
export function DocsPrerequisites({ title, bodyPrefix, linkLabel, bodySuffix, accent = 'dev' }: DocsPrerequisitesProps) {
  return (
    <div className="step-card">
      <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--step-text-primary)', marginBottom: '12px' }}>
        {title}
      </div>
      <div style={{ fontSize: '14px', lineHeight: '1.7', color: 'var(--step-text-tertiary)' }}>
        {bodyPrefix}
        <Link href={paths.dashboard.createApp} style={{ color: accentColor(accent), fontWeight: 600 }}>
          {linkLabel}
        </Link>
        {bodySuffix}
      </div>
    </div>
  )
}
