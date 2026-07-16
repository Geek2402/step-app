'use client'

import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'

/** Landing page "How it works" section — three-step explanation next to a code sample. */
export default function LandingHowItWorks() {
  const { lang } = useLanguage()
  const t = DICT[lang].landing

  const steps = [
    { title: t.step1Title, body: t.step1Body },
    { title: t.step2Title, body: t.step2Body },
    { title: t.step3Title, body: t.step3Body },
  ]

  return (
    <div className="step-container" style={{ paddingBottom: 'clamp(56px, 9vw, 100px)' }}>
      <div
        className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]"
        style={{
          background: 'linear-gradient(180deg, var(--step-bg-card), var(--step-bg-base))',
          border: '1px solid var(--step-border-default)',
          borderRadius: '20px',
          padding: 'clamp(24px, 5vw, 48px)',
          gap: 'clamp(28px, 5vw, 48px)',
          alignItems: 'center',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '13px',
              color: 'var(--step-text-muted)',
              letterSpacing: '0.08em',
              marginBottom: '16px',
            }}
          >
            {t.howLabel}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            {steps.map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '8px',
                    background: 'var(--step-icon-tile-bg)',
                    color: 'var(--step-accent-indigo)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </div>
                <div>
                  <div
                    style={{
                      color: 'var(--step-text-primary)',
                      fontWeight: 600,
                      fontSize: '16px',
                    }}
                  >
                    {step.title}
                  </div>
                  <div
                    style={{
                      color: 'var(--step-text-tertiary)',
                      fontSize: '14px',
                      marginTop: '4px',
                    }}
                  >
                    {step.body}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            background: 'var(--step-bg-base)',
            border: '1px solid var(--step-border-default)',
            borderRadius: '14px',
            padding: '28px',
            fontFamily: 'var(--font-jetbrains-mono)',
            fontSize: '13.5px',
            color: 'var(--step-text-secondary)',
            lineHeight: 2,
            overflowX: 'auto',
          }}
        >
          <div style={{ color: 'var(--step-text-tertiary)' }}>{t.codeComment}</div>
          <div>
            <span style={{ color: 'var(--step-accent-violet)' }}>await</span>
            {' step.otp.request(email)'}
          </div>
          <div>
            <span style={{ color: 'var(--step-accent-violet)' }}>await</span>
            {' step.otp.verify(email, code)'}
          </div>
          <div style={{ marginTop: '10px', color: 'var(--step-status-success)' }}>
            ✓ {t.sessionCreated}
          </div>
        </div>
      </div>
    </div>
  )
}
