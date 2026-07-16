'use client'

import { CaretDownIcon } from '@phosphor-icons/react'
import type { Lang } from '@/lib/types'
import { accentColor, type Accent } from '@/lib/ui/accent'
import { ENDPOINTS } from './endpoints-data'
import { getMethodColor } from './endpoint-code-samples'

/** Identifies which section of the docs page is currently displayed. */
export type DocsSection = 'prerequisites' | 'installation' | 'documentation'

export interface DocsSidebarProps {
  section: DocsSection
  onSectionChange: (section: DocsSection) => void
  selectedEndpointId: string
  onSelectEndpoint: (id: string) => void
  lang: Lang
  labels: {
    prerequisites: string
    installation: string
    documentation: string
    groupUsers: string
    groupAuth: string
  }
  /** Accent of the active section and HTTP method badges — `dev` (indigo, default) or `admin` (amber). */
  accent?: Accent
}

/** Ordered list of sidebar sections with the label key used to look up their display text. */
const SECTIONS: { value: DocsSection; labelKey: keyof DocsSidebarProps['labels'] }[] = [
  { value: 'prerequisites', labelKey: 'prerequisites' },
  { value: 'installation', labelKey: 'installation' },
  { value: 'documentation', labelKey: 'documentation' },
]

/** Left column (1/3): the 3 sections, "Documentation" expands into the list of endpoints. */
export function DocsSidebar({
  section,
  onSectionChange,
  selectedEndpointId,
  onSelectEndpoint,
  lang,
  labels,
  accent = 'dev',
}: DocsSidebarProps) {
  const usersEndpoints = ENDPOINTS.filter((ep) => ep.category === 'users')
  const authEndpoints = ENDPOINTS.filter((ep) => ep.category === 'auth')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
      {SECTIONS.map((s) => {
        const isActive = section === s.value
        const isDocumentation = s.value === 'documentation'
        return (
          <div key={s.value}>
            <button
              type="button"
              onClick={() => onSectionChange(s.value)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                padding: '10px 12px',
                borderRadius: 'var(--radius-md)',
                border: 'none',
                fontSize: '14.5px',
                fontWeight: 600,
                textAlign: 'left',
                cursor: 'pointer',
                background: isActive ? `color-mix(in oklch, ${accentColor(accent)} 18%, transparent)` : 'transparent',
                color: isActive ? accentColor(accent) : 'var(--step-text-secondary)',
              }}
            >
              {labels[s.labelKey]}
              {isDocumentation && (
                <CaretDownIcon
                  size={14}
                  weight="bold"
                  style={{
                    transform: isActive ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.15s ease',
                  }}
                />
              )}
            </button>

            {isDocumentation && isActive && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '10px 4px 6px 12px' }}>
                <EndpointGroup
                  title={labels.groupUsers}
                  endpoints={usersEndpoints}
                  selectedEndpointId={selectedEndpointId}
                  onSelectEndpoint={onSelectEndpoint}
                  lang={lang}
                  accent={accent}
                />
                <EndpointGroup
                  title={labels.groupAuth}
                  endpoints={authEndpoints}
                  selectedEndpointId={selectedEndpointId}
                  onSelectEndpoint={onSelectEndpoint}
                  lang={lang}
                  accent={accent}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

/** Titled list of endpoint buttons (e.g. "Users" or "Auth") within the documentation section. */
function EndpointGroup({
  title,
  endpoints,
  selectedEndpointId,
  onSelectEndpoint,
  lang,
  accent,
}: {
  title: string
  endpoints: typeof ENDPOINTS
  selectedEndpointId: string
  onSelectEndpoint: (id: string) => void
  lang: Lang
  accent: Accent
}) {
  return (
    <div>
      <div
        style={{
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: 'var(--step-text-faint)',
          padding: '2px 8px 6px',
        }}
      >
        {title}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
        {endpoints.map((ep) => {
          const isSelected = ep.id === selectedEndpointId
          return (
            <button
              key={ep.id}
              type="button"
              onClick={() => onSelectEndpoint(ep.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '7px 8px',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                fontSize: '13px',
                textAlign: 'left',
                cursor: 'pointer',
                background: isSelected ? 'var(--step-bg-input)' : 'transparent',
                color: isSelected ? 'var(--step-text-primary)' : 'var(--step-text-tertiary)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-jetbrains-mono)',
                  fontSize: '10.5px',
                  fontWeight: 700,
                  color: getMethodColor(ep.method, accent),
                  width: '38px',
                  flexShrink: 0,
                }}
              >
                {ep.method}
              </span>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ep.title[lang]}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
