'use client'

import { useState } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { useUser } from '@/contexts/auth/user-context'
import { SwaggerBanner } from './swagger-banner'
import { DocsSidebar, type DocsSection } from './docs-sidebar'
import { DocsPrerequisites } from './docs-prerequisites'
import { DocsInstallation } from './docs-installation'
import { DocsReference } from './docs-reference'
import { ENDPOINTS } from './endpoints-data'

/** Developer dashboard "Docs" page: prerequisites, installation, and API reference sections. */
export default function DashboardDocs() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev
  const { user } = useUser()
  const accent = user?.is_admin === true ? 'admin' : 'dev'

  const [section, setSection] = useState<DocsSection>('prerequisites')
  const [selectedEndpointId, setSelectedEndpointId] = useState<string>(ENDPOINTS[0].id)

  const selectedEndpoint = ENDPOINTS.find((ep) => ep.id === selectedEndpointId)

  /** Updates the active docs section. */
  const handleSectionChange = (next: DocsSection) => {
    setSection(next)
  }

  return (
    <div>
      <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--step-text-primary-strong)', marginBottom: '8px' }}>
        {t.docs}
      </div>
      <div style={{ fontSize: '14px', color: 'var(--step-text-tertiary)', marginBottom: '24px' }}>{t.docsSubtitle}</div>

      <SwaggerBanner text={t.docsSwaggerBannerText} ctaLabel={t.docsSwaggerBannerCta} />

      <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 33%', maxWidth: '33%' }}>
          <DocsSidebar
            section={section}
            onSectionChange={handleSectionChange}
            selectedEndpointId={selectedEndpointId}
            onSelectEndpoint={setSelectedEndpointId}
            lang={lang}
            labels={{
              prerequisites: t.docsSectionPrerequisites,
              installation: t.docsSectionInstallation,
              documentation: t.docs,
              groupUsers: t.docsRefEndpointsGroupUsers,
              groupAuth: t.docsRefEndpointsGroupAuth,
            }}
            accent={accent}
          />
        </div>

        <div style={{ flex: '1 1 67%', maxWidth: '67%', minWidth: 0 }}>
          {section === 'prerequisites' && (
            <DocsPrerequisites
              title={t.docsPrereqTitle}
              bodyPrefix={t.docsPrereqBodyPrefix}
              linkLabel={t.docsPrereqLinkLabel}
              bodySuffix={t.docsPrereqBodySuffix}
              accent={accent}
            />
          )}

          {section === 'installation' && (
            <DocsInstallation
              tabNodeLabel={t.docsTabNode}
              tabPythonLabel={t.docsTabPython}
              stepInstallLabel={t.docsInstallStepInstall}
              stepInitLabel={t.docsInstallStepInit}
              stepCreateLabel={t.docsInstallStepCreate}
              accent={accent}
            />
          )}

          {section === 'documentation' && (
            <DocsReference
              endpoint={selectedEndpoint}
              lang={lang}
              labels={{
                tabNode: t.docsTabNode,
                tabPython: t.docsTabPython,
                tabRaw: t.docsTabRaw,
                fieldPathParams: t.docsFieldPathParams,
                fieldQueryParams: t.docsFieldQueryParams,
                fieldBody: t.docsFieldBody,
                fieldHeaders: t.docsFieldHeaders,
                fieldResponse: t.docsFieldResponse,
                fieldRequired: t.docsFieldRequired,
                fieldOptional: t.docsFieldOptional,
                fieldCurlExample: t.docsFieldCurlExample,
                noContent: t.docsNoContent,
                selectEndpointHint: t.docsSelectEndpointHint,
              }}
              accent={accent}
            />
          )}
        </div>
      </div>
    </div>
  )
}