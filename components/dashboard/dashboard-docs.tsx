'use client'

import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import CodeBlock from '@/components/ui/code-block'

export default function DashboardDocs() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev

  return (
    <div style={{ maxWidth: '820px' }}>
      <div style={{ fontSize: '24px', fontWeight: 700, color: 'oklch(97% 0.01 264)', marginBottom: '8px' }}>
        {t.docs}
      </div>
      <div style={{ fontSize: '14px', color: 'oklch(55% 0.02 264)', marginBottom: '32px' }}>
        {t.docsSubtitle}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Step 1 */}
        <div
          style={{
            background: '#0e0f16',
            border: '1px solid oklch(20% 0.01 264)',
            borderRadius: '14px',
            padding: '24px',
          }}
        >
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'oklch(94% 0.01 264)', marginBottom: '12px' }}>
            {t.docStep1}
          </div>
          <CodeBlock>
            <span style={{ color: 'oklch(75% 0.15 200)' }}>npm install @step/auth</span>
          </CodeBlock>
        </div>

        {/* Step 2 */}
        <div
          style={{
            background: '#0e0f16',
            border: '1px solid oklch(20% 0.01 264)',
            borderRadius: '14px',
            padding: '24px',
          }}
        >
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'oklch(94% 0.01 264)', marginBottom: '12px' }}>
            {t.docStep2}
          </div>
          <CodeBlock>
            <div>
              <span style={{ color: 'oklch(70% 0.15 300)' }}>import</span>
              {' { StepClient } '}
              <span style={{ color: 'oklch(70% 0.15 300)' }}>from</span>
              {' '}
              <span style={{ color: 'oklch(75% 0.15 145)' }}>{`'@step/auth'`}</span>
              {';'}
            </div>
            <div style={{ marginTop: '8px' }}>
              <span style={{ color: 'oklch(70% 0.15 300)' }}>const</span>
              {' step = '}
              <span style={{ color: 'oklch(70% 0.15 300)' }}>new</span>
              {' StepClient({ apiKey: '}
              <span style={{ color: 'oklch(75% 0.15 145)' }}>{`'sk_live_...'`}</span>
              {' });'}
            </div>
          </CodeBlock>
        </div>

        {/* Step 3 */}
        <div
          style={{
            background: '#0e0f16',
            border: '1px solid oklch(20% 0.01 264)',
            borderRadius: '14px',
            padding: '24px',
          }}
        >
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'oklch(94% 0.01 264)', marginBottom: '12px' }}>
            {t.docStep3}
          </div>
          <CodeBlock>
            <div>
              <span style={{ color: 'oklch(70% 0.15 300)' }}>await</span>
              {' step.otp.request({ email });'}
            </div>
          </CodeBlock>
        </div>

        {/* Step 4 */}
        <div
          style={{
            background: '#0e0f16',
            border: '1px solid oklch(20% 0.01 264)',
            borderRadius: '14px',
            padding: '24px',
          }}
        >
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'oklch(94% 0.01 264)', marginBottom: '12px' }}>
            {t.docStep4}
          </div>
          <CodeBlock>
            <div>
              <span style={{ color: 'oklch(70% 0.15 300)' }}>const</span>
              {' { session_token } = '}
              <span style={{ color: 'oklch(70% 0.15 300)' }}>await</span>
              {' step.otp.verify({ email, code });'}
            </div>
          </CodeBlock>
        </div>

        {/* API Reference */}
        <div
          style={{
            background: '#0e0f16',
            border: '1px solid oklch(20% 0.01 264)',
            borderRadius: '14px',
            padding: '24px',
          }}
        >
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'oklch(94% 0.01 264)', marginBottom: '12px' }}>
            {t.apiReference}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
            {[
              { method: 'POST', path: '/v1/otp/request', color: 'oklch(70% 0.15 300)' },
              { method: 'POST', path: '/v1/otp/verify', color: 'oklch(70% 0.15 300)' },
              { method: 'GET', path: '/v1/users', color: 'oklch(75% 0.15 200)' },
              { method: 'GET', path: '/v1/sessions', color: 'oklch(75% 0.15 200)' },
            ].map((ep, i) => (
              <div key={i} style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-jetbrains-mono)',
                    color: ep.color,
                    width: '60px',
                  }}
                >
                  {ep.method}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-jetbrains-mono)',
                    color: 'oklch(90% 0.01 264)',
                  }}
                >
                  {ep.path}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
