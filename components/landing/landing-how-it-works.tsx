'use client'

import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'

export default function LandingHowItWorks() {
  const { lang } = useLanguage()
  const t = DICT[lang].landing

  const steps = [
    { title: t.step1Title, body: t.step1Body },
    { title: t.step2Title, body: t.step2Body },
    { title: t.step3Title, body: t.step3Body },
  ]

  return (
    <div
      style={{
        padding: '0 64px 100px',
        maxWidth: '1440px',
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          background: 'linear-gradient(180deg, #0e0f16, #0a0b10)',
          border: '1px solid oklch(26% 0.01 264)',
          borderRadius: '20px',
          padding: '48px',
          display: 'grid',
          gridTemplateColumns: '1.1fr 1fr',
          gap: '48px',
          alignItems: 'center',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '13px',
              color: 'oklch(60% 0.02 264)',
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
                    background: 'oklch(24% 0.05 275)',
                    color: 'oklch(80% 0.15 275)',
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
                      color: 'oklch(94% 0.01 264)',
                      fontWeight: 600,
                      fontSize: '16px',
                    }}
                  >
                    {step.title}
                  </div>
                  <div
                    style={{
                      color: 'oklch(60% 0.02 264)',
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
            background: '#0a0b0f',
            border: '1px solid oklch(24% 0.01 264)',
            borderRadius: '14px',
            padding: '28px',
            fontFamily: 'var(--font-jetbrains-mono)',
            fontSize: '13.5px',
            color: 'oklch(80% 0.02 264)',
            lineHeight: 2,
          }}
        >
          <div style={{ color: 'oklch(60% 0.02 264)' }}>{t.codeComment}</div>
          <div>
            <span style={{ color: 'oklch(70% 0.15 300)' }}>await</span>
            {' step.otp.request(email)'}
          </div>
          <div>
            <span style={{ color: 'oklch(70% 0.15 300)' }}>await</span>
            {' step.otp.verify(email, code)'}
          </div>
          <div style={{ marginTop: '10px', color: 'oklch(75% 0.17 145)' }}>
            ✓ {t.sessionCreated}
          </div>
        </div>
      </div>
    </div>
  )
}
