'use client'

import Link from 'next/link'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { paths } from '@/paths'
import { usePageTitle } from '@/hooks/use-page-title'
import StatusShell from '@/components/status/status-shell'
import { codeStyle } from '@/components/status/status-styles'
import { titleStyle, subtitleStyle, ctaStyle } from '@/components/auth/auth-styles'

/** Content of the 404 page — nonexistent route (`app/not-found.tsx`). */
export default function NotFoundContent() {
  const { lang } = useLanguage()
  const t = DICT[lang].status
  usePageTitle(t.pageTitle404)

  return (
    <StatusShell>
      <div style={codeStyle}>404</div>
      <div style={{ ...titleStyle, marginBottom: '10px' }}>{t.title404}</div>
      <div style={{ ...subtitleStyle, marginBottom: '28px' }}>{t.body404}</div>
      <Link
        href={paths.root}
        style={{ ...ctaStyle, display: 'inline-block', width: 'auto', padding: '14px 28px', textDecoration: 'none' }}
      >
        {t.backHome}
      </Link>
    </StatusShell>
  )
}
