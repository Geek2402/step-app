'use client'

import { useState } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { randHex } from '@/lib/mock-data'

interface GeneratedTokens {
  pubKey: string
  secretKey: string
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  background: '#0a0b0f',
  border: '1px solid oklch(30% 0.01 264)',
  borderRadius: '10px',
  padding: '14px 16px',
  color: 'oklch(94% 0.01 264)',
  fontSize: '15px',
  fontFamily: 'inherit',
  outline: 'none',
}

const labelStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'oklch(70% 0.02 264)',
  display: 'block',
  marginBottom: '8px',
}

export default function AdminCreateApp() {
  const { lang } = useLanguage()
  const t = DICT[lang].admin

  const [appName, setAppName] = useState('')
  const [ownerEmail, setOwnerEmail] = useState('')
  const [tokens, setTokens] = useState<GeneratedTokens | null>(null)

  const generate = () => {
    setTokens({
      pubKey: 'pk_live_' + randHex(24),
      secretKey: 'sk_live_' + randHex(32),
    })
  }

  return (
    <div style={{ maxWidth: '560px' }}>
      <div style={{ fontSize: '24px', fontWeight: 700, color: 'oklch(97% 0.01 264)', marginBottom: '6px' }}>
        {t.createAppTitle}
      </div>
      <div style={{ fontSize: '14px', color: 'oklch(55% 0.02 264)', marginBottom: '28px' }}>
        {t.createAppSubtitle}
      </div>

      <div
        style={{
          background: '#0e0f16',
          border: '1px solid oklch(20% 0.01 264)',
          borderRadius: '14px',
          padding: '28px',
        }}
      >
        <label style={labelStyle}>{t.appName}</label>
        <input
          type="text"
          placeholder="Acme Web"
          value={appName}
          onChange={(e) => setAppName(e.target.value)}
          style={{ ...inputStyle, marginBottom: '16px' }}
        />

        <label style={labelStyle}>{t.ownerEmail}</label>
        <input
          type="email"
          placeholder="dev@acme.com"
          value={ownerEmail}
          onChange={(e) => setOwnerEmail(e.target.value)}
          style={{ ...inputStyle, marginBottom: '20px' }}
        />

        <button
          onClick={generate}
          style={{
            cursor: 'pointer',
            textAlign: 'center',
            background: 'linear-gradient(135deg, oklch(68% 0.19 275), oklch(65% 0.16 300))',
            color: '#0a0b0f',
            padding: '14px',
            borderRadius: '10px',
            fontWeight: 600,
            fontSize: '15px',
            border: 'none',
            width: '100%',
          }}
        >
          {t.generateTokens}
        </button>

        {tokens && (
          <div
            style={{
              marginTop: '24px',
              paddingTop: '24px',
              borderTop: '1px solid oklch(20% 0.01 264)',
            }}
          >
            <div
              style={{
                fontSize: '13px',
                color: 'oklch(70% 0.15 145)',
                marginBottom: '14px',
              }}
            >
              ✓ {t.appCreated}
            </div>

            <div style={{ fontSize: '12px', color: 'oklch(50% 0.02 264)', marginBottom: '6px' }}>
              {t.pubKeyLabel}
            </div>
            <div
              style={{
                background: '#0a0b0f',
                borderRadius: '8px',
                padding: '12px 14px',
                fontFamily: 'var(--font-jetbrains-mono)',
                fontSize: '13px',
                color: 'oklch(75% 0.15 200)',
                marginBottom: '14px',
                wordBreak: 'break-all',
              }}
            >
              {tokens.pubKey}
            </div>

            <div style={{ fontSize: '12px', color: 'oklch(50% 0.02 264)', marginBottom: '6px' }}>
              {t.secretKeyLabel}
            </div>
            <div
              style={{
                background: '#0a0b0f',
                borderRadius: '8px',
                padding: '12px 14px',
                fontFamily: 'var(--font-jetbrains-mono)',
                fontSize: '13px',
                color: 'oklch(80% 0.16 30)',
                wordBreak: 'break-all',
              }}
            >
              {tokens.secretKey}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
