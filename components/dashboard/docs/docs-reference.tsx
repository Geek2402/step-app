'use client'

import { useState } from 'react'
import type { Lang } from '@/lib/types'
import { SegmentedTabs } from '@/components/ui/segmented-tabs'
import CodeBlock from '@/components/ui/code-block'
import type { Accent } from '@/lib/ui/accent'
import type { EndpointDoc, EndpointParam } from './endpoints-data'
import { buildNodeSample, buildPythonSample, buildRawSample, getMethodColor, CodeSample } from './endpoint-code-samples'

type RefTab = 'node' | 'python' | 'raw'

export interface DocsReferenceLabels {
  tabNode: string
  tabPython: string
  tabRaw: string
  fieldPathParams: string
  fieldQueryParams: string
  fieldBody: string
  fieldHeaders: string
  fieldResponse: string
  fieldRequired: string
  fieldOptional: string
  fieldCurlExample: string
  noContent: string
  selectEndpointHint: string
}

export interface DocsReferenceProps {
  endpoint: EndpointDoc | undefined
  lang: Lang
  labels: DocsReferenceLabels
  /** Accent of the Node/Python/raw HTTP tabs and the method badge — `dev` (indigo, default) or `admin` (amber). */
  accent?: Accent
}

/** Content of the "Documentation" section: full detail of an endpoint, from 3 angles (Node/Python/raw HTTP). */
export function DocsReference({ endpoint, lang, labels, accent = 'dev' }: DocsReferenceProps) {
  const [tab, setTab] = useState<RefTab>('node')

  if (!endpoint) {
    return (
      <div style={{ fontSize: '14px', color: 'var(--step-text-muted)', padding: '24px 0' }}>{labels.selectEndpointHint}</div>
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
        <span
          style={{
            fontFamily: 'var(--font-jetbrains-mono)',
            fontSize: '12px',
            fontWeight: 700,
            color: getMethodColor(endpoint.method, accent),
          }}
        >
          {endpoint.method}
        </span>
        <span style={{ fontFamily: 'var(--font-jetbrains-mono)', fontSize: '13px', color: 'var(--step-text-tertiary)' }}>
          {endpoint.path}
        </span>
      </div>
      <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--step-text-primary-strong)', marginBottom: '8px' }}>
        {endpoint.title[lang]}
      </div>
      <div style={{ fontSize: '14px', color: 'var(--step-text-tertiary)', marginBottom: '16px' }}>
        {endpoint.description[lang]}
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {endpoint.appTokenHeader && <HeaderChip name="X-App-Token" />}
        {endpoint.authHeader && <HeaderChip name="Authorization" />}
      </div>

      <ParamTable title={labels.fieldPathParams} params={endpoint.pathParams} labels={labels} lang={lang} />
      <ParamTable title={labels.fieldQueryParams} params={endpoint.queryParams} labels={labels} lang={lang} />
      <ParamTable title={labels.fieldBody} params={endpoint.bodyParams} labels={labels} lang={lang} />

      <SegmentedTabs
        value={tab}
        onChange={setTab}
        options={[
          { value: 'node', label: labels.tabNode },
          { value: 'python', label: labels.tabPython },
          { value: 'raw', label: labels.tabRaw },
        ]}
        accent={accent}
      />

      {tab === 'node' && <CodeSample code={buildNodeSample(endpoint)} />}
      {tab === 'python' && <CodeSample code={buildPythonSample(endpoint)} />}
      {tab === 'raw' && <RawSample endpoint={endpoint} labels={labels} accent={accent} />}

      <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--step-text-muted)', margin: '24px 0 10px' }}>
        {labels.fieldResponse} — <span style={{ fontFamily: 'var(--font-jetbrains-mono)' }}>{endpoint.responseStatus}</span>
      </div>
      {endpoint.responseExample === null ? (
        <div style={{ fontSize: '13px', color: 'var(--step-text-faint)' }}>{labels.noContent}</div>
      ) : (
        <CodeBlock>
          <pre style={{ margin: 0, fontFamily: 'inherit', fontSize: 'inherit', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
            {JSON.stringify(endpoint.responseExample, null, 2)}
          </pre>
        </CodeBlock>
      )}
    </div>
  )
}

/** Small pill showing a required HTTP header name (e.g. `X-App-Token`, `Authorization`). */
function HeaderChip({ name }: { name: string }) {
  return (
    <span
      style={{
        fontFamily: 'var(--font-jetbrains-mono)',
        fontSize: '12px',
        fontWeight: 600,
        color: 'var(--step-accent-cyan)',
        background: 'color-mix(in oklch, var(--step-accent-cyan) 14%, var(--step-bg-card))',
        border: '1px solid color-mix(in oklch, var(--step-accent-cyan) 30%, var(--step-border-default))',
        borderRadius: 'var(--radius-sm)',
        padding: '3px 9px',
      }}
    >
      {name}
    </span>
  )
}

/** Renders a titled table of endpoint parameters (path/query/body), or nothing when the list is empty. */
function ParamTable({
  title,
  params,
  labels,
  lang,
}: {
  title: string
  params: EndpointParam[]
  labels: DocsReferenceLabels
  lang: Lang
}) {
  if (params.length === 0) return null
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--step-text-muted)', marginBottom: '8px' }}>{title}</div>
      <div
        style={{
          background: 'var(--step-bg-card)',
          border: '1px solid var(--step-border-default)',
          borderRadius: 'var(--radius-lg)',
          padding: '4px 16px',
        }}
      >
        {params.map((p, i) => (
          <div
            key={p.name}
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '12px',
              padding: '10px 0',
              borderBottom: i < params.length - 1 ? '1px solid var(--step-border-subtle)' : 'none',
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontFamily: 'var(--font-jetbrains-mono)', fontSize: '13px', color: 'var(--step-text-primary)', fontWeight: 600 }}>
              {p.name}
            </span>
            <span style={{ fontFamily: 'var(--font-jetbrains-mono)', fontSize: '12px', color: 'var(--step-text-faint)' }}>{p.type}</span>
            <span
              style={{
                fontSize: '11.5px',
                fontWeight: 600,
                color: p.required ? 'var(--step-status-warning)' : 'var(--step-text-faint)',
              }}
            >
              {p.required ? labels.fieldRequired : labels.fieldOptional}
            </span>
            <span style={{ fontSize: '13px', color: 'var(--step-text-tertiary)' }}>{p.description[lang]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Raw HTTP view of an endpoint: request line, headers, body, and an equivalent curl command. */
function RawSample({ endpoint, labels, accent }: { endpoint: EndpointDoc; labels: DocsReferenceLabels; accent: Accent }) {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? ''
  const sample = buildRawSample(endpoint, backendUrl)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <CodeBlock>
        <span style={{ color: getMethodColor(endpoint.method, accent), fontWeight: 700 }}>{sample.method}</span> {sample.url}
      </CodeBlock>

      {sample.headers.length > 0 && (
        <div>
          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--step-text-muted)', marginBottom: '6px' }}>
            {labels.fieldHeaders}
          </div>
          <CodeBlock>
            <pre style={{ margin: 0, fontFamily: 'inherit', fontSize: 'inherit' }}>
              {sample.headers.map(([name, value]) => `${name}: ${value}`).join('\n')}
            </pre>
          </CodeBlock>
        </div>
      )}

      {sample.body && (
        <div>
          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--step-text-muted)', marginBottom: '6px' }}>
            {labels.fieldBody}
          </div>
          <CodeBlock>
            <pre style={{ margin: 0, fontFamily: 'inherit', fontSize: 'inherit', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
              {sample.body}
            </pre>
          </CodeBlock>
        </div>
      )}

      <div>
        <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--step-text-muted)', marginBottom: '6px' }}>
          {labels.fieldCurlExample}
        </div>
        <CodeBlock>
          <pre style={{ margin: 0, fontFamily: 'inherit', fontSize: 'inherit', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
            {sample.curl}
          </pre>
        </CodeBlock>
      </div>
    </div>
  )
}
