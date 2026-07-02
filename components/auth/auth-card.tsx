'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries'
import LangToggle from '@/components/ui/lang-toggle'
import OtpInputs from './otp-inputs'

type AuthStep = 'login' | 'signup' | 'otp' | 'done'

interface AuthCardProps {
  initialStep?: AuthStep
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

const ctaStyle: React.CSSProperties = {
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
}

const labelStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'oklch(70% 0.02 264)',
  display: 'block',
  marginBottom: '8px',
}

export default function AuthCard({ initialStep = 'login' }: AuthCardProps) {
  const { lang } = useLanguage()
  const t = DICT[lang].auth
  const router = useRouter()

  const [step, setStep] = useState<AuthStep>(initialStep)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [digits, setDigits] = useState(['', '', '', '', '', ''])
  const [otpError, setOtpError] = useState(false)

  const goLogin = () => { setStep('login'); setOtpError(false) }
  const goSignup = () => { setStep('signup'); setOtpError(false) }
  const requestOtp = () => { setStep('otp'); setOtpError(false); setDigits(['', '', '', '', '', '']) }
  const resendOtp = () => { setDigits(['', '', '', '', '', '']); setOtpError(false) }
  const verifyOtp = () => {
    if (digits.join('') === '123456') {
      setStep('done')
      setTimeout(() => router.push('/dashboard'), 1500)
    } else {
      setOtpError(true)
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0a0b0f',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-200px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '900px',
          height: '500px',
          background: 'radial-gradient(ellipse at center, oklch(45% 0.16 275 / 0.28), transparent 70%)',
          filter: 'blur(20px)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          width: '440px',
          display: 'flex',
          flexDirection: 'column',
          gap: '28px',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ width: '78px' }} />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '22px',
              color: 'oklch(97% 0.01 264)',
            }}
          >
            <div
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '7px',
                background: 'linear-gradient(135deg, oklch(70% 0.18 275), oklch(70% 0.15 320))',
              }}
            />
            Step
          </div>
          <div style={{ width: '78px', display: 'flex', justifyContent: 'flex-end' }}>
            <LangToggle size="sm" />
          </div>
        </div>

        {/* Card */}
        <div
          style={{
            background: 'linear-gradient(180deg, #0e0f16, #0a0b10)',
            border: '1px solid oklch(26% 0.01 264)',
            borderRadius: '18px',
            padding: '40px',
            boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
          }}
        >
          {step === 'login' && (
            <div>
              <div style={{ fontSize: '22px', fontWeight: 700, color: 'oklch(96% 0.01 264)', marginBottom: '6px' }}>
                {t.loginTitle}
              </div>
              <div style={{ fontSize: '14px', color: 'oklch(60% 0.02 264)', marginBottom: '28px' }}>
                {t.loginSubtitle}
              </div>
              <label style={labelStyle}>{t.email}</label>
              <input
                type="email"
                placeholder="dev@acme.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ ...inputStyle, marginBottom: '20px' }}
              />
              <button onClick={requestOtp} style={ctaStyle}>{t.sendCode}</button>
              <div style={{ textAlign: 'center', marginTop: '22px', fontSize: '14px', color: 'oklch(60% 0.02 264)' }}>
                {t.noAccount}{' '}
                <span
                  onClick={goSignup}
                  style={{ cursor: 'pointer', color: 'oklch(78% 0.14 275)', fontWeight: 600 }}
                >
                  {t.signupLink}
                </span>
              </div>
            </div>
          )}

          {step === 'signup' && (
            <div>
              <div style={{ fontSize: '22px', fontWeight: 700, color: 'oklch(96% 0.01 264)', marginBottom: '6px' }}>
                {t.signupTitle}
              </div>
              <div style={{ fontSize: '14px', color: 'oklch(60% 0.02 264)', marginBottom: '28px' }}>
                {t.signupSubtitle}
              </div>
              <label style={labelStyle}>{t.name}</label>
              <input
                type="text"
                placeholder="Ada Lovelace"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ ...inputStyle, marginBottom: '16px' }}
              />
              <label style={labelStyle}>{t.email}</label>
              <input
                type="email"
                placeholder="dev@acme.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ ...inputStyle, marginBottom: '20px' }}
              />
              <button onClick={requestOtp} style={ctaStyle}>{t.createAccount}</button>
              <div style={{ textAlign: 'center', marginTop: '22px', fontSize: '14px', color: 'oklch(60% 0.02 264)' }}>
                {t.hasAccount}{' '}
                <span
                  onClick={goLogin}
                  style={{ cursor: 'pointer', color: 'oklch(78% 0.14 275)', fontWeight: 600 }}
                >
                  {t.loginLink}
                </span>
              </div>
            </div>
          )}

          {step === 'otp' && (
            <div>
              <div style={{ fontSize: '22px', fontWeight: 700, color: 'oklch(96% 0.01 264)', marginBottom: '6px' }}>
                {t.otpTitle}
              </div>
              <div style={{ fontSize: '14px', color: 'oklch(60% 0.02 264)', marginBottom: '28px' }}>
                {t.otpSentTo}{' '}
                <span style={{ color: 'oklch(85% 0.01 264)', fontFamily: 'var(--font-jetbrains-mono)' }}>
                  {email || 'dev@acme.com'}
                </span>
              </div>
              <OtpInputs digits={digits} onChange={setDigits} />
              {otpError && (
                <div
                  style={{
                    fontSize: '13px',
                    color: 'oklch(65% 0.18 30)',
                    marginBottom: '16px',
                    fontFamily: 'var(--font-jetbrains-mono)',
                  }}
                >
                  {t.otpError}
                </div>
              )}
              <button onClick={verifyOtp} style={{ ...ctaStyle, marginBottom: '16px' }}>{t.verify}</button>
              <div style={{ textAlign: 'center', fontSize: '14px', color: 'oklch(60% 0.02 264)' }}>
                {t.gotNothing}{' '}
                <span
                  onClick={resendOtp}
                  style={{ cursor: 'pointer', color: 'oklch(78% 0.14 275)', fontWeight: 600 }}
                >
                  {t.resend}
                </span>
              </div>
            </div>
          )}

          {step === 'done' && (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: 'oklch(30% 0.1 145)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  fontSize: '26px',
                  color: 'oklch(85% 0.17 145)',
                }}
              >
                ✓
              </div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: 'oklch(96% 0.01 264)', marginBottom: '8px' }}>
                {t.connected}
              </div>
              <div style={{ fontSize: '14px', color: 'oklch(60% 0.02 264)' }}>{t.redirecting}</div>
            </div>
          )}
        </div>

        {/* Terms */}
        <div style={{ textAlign: 'center', fontSize: '13px', color: 'oklch(45% 0.02 264)' }}>
          {t.terms}
        </div>
      </div>
    </div>
  )
}
