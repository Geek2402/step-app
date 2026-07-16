'use client'

import Link from 'next/link'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { paths } from '@/paths'
import { usePageTitle } from '@/hooks/use-page-title'
import StatusShell from '@/components/status/status-shell'
import { codeStyle } from '@/components/status/status-styles'
import { titleStyle, subtitleStyle, ctaStyle, footNoteStyle, linkStyle } from '@/components/auth/auth-styles'

/**
 * Content of the 503 page (`app/service-unavailable/page.tsx`) — the backend is unreachable.
 * "Retry" reloads the page to retry the API call that triggered the 503.
 */
export default function ServiceUnavailableContent() {
  const { lang } = useLanguage()
  const t = DICT[lang].status
  usePageTitle(t.pageTitle503)

  return (
    <StatusShell>
      <div style={codeStyle}>503</div>
      <div style={{ ...titleStyle, marginBottom: '10px' }}>{t.title503}</div>
      <div style={{ ...subtitleStyle, marginBottom: '28px' }}>{t.body503}</div>
      <button type="button" onClick={() => window.location.reload()} style={ctaStyle}>
        {t.retry}
      </button>
      <div style={{ ...footNoteStyle, marginTop: '20px' }}>
        <Link href={paths.root} style={linkStyle}>
          {t.backHome}
        </Link>
      </div>
    </StatusShell>
  )
}
