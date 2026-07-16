'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { paths } from '@/paths'
import { usePageTitle } from '@/hooks/use-page-title'
import LandingNav from './landing-nav'
import LandingFooter from './landing-footer'

/** Billing cadence selected on the pricing toggle. */
type Billing = 'monthly' | 'annual'

/** `/pricing` page — plan cards with a monthly/annual billing toggle, a FAQ section, and a bottom CTA. */
export default function PricingPage() {
  const { lang } = useLanguage()
  const t = DICT[lang].pricing
  usePageTitle(t.pageTitle)
  const [billing, setBilling] = useState<Billing>('monthly')

  const plans = [
    {
      name: t.planFreeName,
      desc: t.planFreeDesc,
      price: billing === 'monthly' ? t.planFreePriceMonthly : t.planFreePriceAnnual,
      priceSuffix: t.perMonth,
      cta: t.planFreeCta,
      features: t.planFreeFeatures,
      popular: false,
      href: paths.auth.signUp,
    },
    {
      name: t.planProName,
      desc: t.planProDesc,
      price: billing === 'monthly' ? t.planProPriceMonthly : t.planProPriceAnnual,
      priceSuffix: t.perMonth,
      cta: t.planProCta,
      features: t.planProFeatures,
      popular: true,
      badge: t.planProBadge,
      href: paths.auth.signUp,
    },
    {
      name: t.planEntName,
      desc: t.planEntDesc,
      price: t.planEntPrice,
      priceSuffix: '',
      cta: t.planEntCta,
      features: t.planEntFeatures,
      popular: false,
      href: paths.auth.signIn,
    },
  ]

  const faqs = [
    { q: t.faq1Q, a: t.faq1A },
    { q: t.faq2Q, a: t.faq2A },
    { q: t.faq3Q, a: t.faq3A },
    { q: t.faq4Q, a: t.faq4A },
  ]

  return (
    <div style={{ width: '100%', minHeight: '100vh', background: 'var(--step-bg-base)' }}>
      <LandingNav />

      {/* Header */}
      <div
        className="step-container relative"
        style={{
          paddingTop: 'clamp(48px, 8vw, 72px)',
          paddingBottom: 'clamp(40px, 7vw, 56px)',
          textAlign: 'center',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-160px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'clamp(480px, 140vw, 900px)',
            height: 'clamp(240px, 45vw, 400px)',
            background: 'radial-gradient(ellipse at center, var(--step-indigo-glow), transparent 70%)',
            filter: 'blur(10px)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '22px' }}>
          <div
            style={{
              fontSize: '13.5px',
              color: 'var(--step-badge-text)',
              background: 'var(--step-badge-bg)',
              border: '1px solid var(--step-badge-border)',
              padding: '7px 16px',
              borderRadius: '100px',
            }}
          >
            {t.badge}
          </div>

          <h1
            style={{
              fontSize: 'clamp(28px, 5.5vw, 42px)',
              lineHeight: '1.2',
              color: 'var(--step-text-primary-strong)',
              margin: 0,
              fontWeight: 700,
              maxWidth: '720px',
            }}
          >
            {t.title}
          </h1>

          <p
            style={{
              fontSize: '16px',
              lineHeight: '1.7',
              color: 'var(--step-text-tertiary)',
              maxWidth: '520px',
              margin: 0,
            }}
          >
            {t.subtitle}
          </p>

          {/* Billing toggle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2px',
              border: '1px solid var(--step-border-strong)',
              borderRadius: '100px',
              padding: '4px',
              marginTop: '8px',
            }}
          >
            <button
              onClick={() => setBilling('monthly')}
              style={{
                padding: '8px 18px',
                borderRadius: '100px',
                fontSize: '14px',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                background: billing === 'monthly' ? 'var(--step-accent-indigo)' : 'transparent',
                color: billing === 'monthly' ? 'var(--step-bg-alt)' : 'var(--step-text-secondary)',
              }}
            >
              {t.billingMonthly}
            </button>
            <button
              onClick={() => setBilling('annual')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 18px',
                borderRadius: '100px',
                fontSize: '14px',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                background: billing === 'annual' ? 'var(--step-accent-indigo)' : 'transparent',
                color: billing === 'annual' ? 'var(--step-bg-alt)' : 'var(--step-text-secondary)',
              }}
            >
              {t.billingAnnual}
              <span
                style={{
                  fontSize: '11.5px',
                  fontWeight: 700,
                  padding: '2px 7px',
                  borderRadius: '5px',
                  background: billing === 'annual' ? 'rgba(10,11,15,0.18)' : 'var(--step-success-tint)',
                  color: billing === 'annual' ? 'var(--step-bg-alt)' : 'var(--step-status-success)',
                }}
              >
                {t.billingSave}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Plans */}
      <div
        className="step-container grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
        style={{
          paddingBottom: 'clamp(56px, 9vw, 100px)',
          gap: '24px',
          alignItems: 'stretch',
        }}
      >
        {plans.map((plan) => (
          <div
            key={plan.name}
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              background: plan.popular
                ? `linear-gradient(180deg, var(--step-accent-tint-strong), var(--step-bg-card) 40%)`
                : 'var(--step-bg-card)',
              border: plan.popular ? '1px solid var(--step-accent-border-soft)' : '1px solid var(--step-border-default)',
              borderRadius: '18px',
              padding: 'clamp(24px, 4vw, 32px)',
              boxShadow: plan.popular ? '0 20px 60px var(--step-accent-shadow)' : 'none',
            }}
          >
            {plan.popular && (
              <div
                style={{
                  position: 'absolute',
                  top: '-13px',
                  left: '32px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  padding: '5px 12px',
                  borderRadius: '100px',
                  background: 'var(--step-gradient-primary)',
                  color: 'var(--step-bg-base)',
                }}
              >
                {plan.badge}
              </div>
            )}

            <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--step-text-primary)' }}>{plan.name}</div>
            <div style={{ fontSize: '14px', color: 'var(--step-text-tertiary)', marginTop: '6px', minHeight: '38px' }}>
              {plan.desc}
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', margin: '20px 0 24px' }}>
              <span style={{ fontSize: 'clamp(30px, 4vw, 38px)', fontWeight: 700, color: 'var(--step-text-primary-strong)', fontFamily: 'var(--font-jetbrains-mono)' }}>
                {plan.price === t.planEntPrice ? plan.price : `${t.currency}${plan.price}`}
              </span>
              {plan.priceSuffix && (
                <span style={{ fontSize: '14px', color: 'var(--step-text-tertiary)' }}>{plan.priceSuffix}</span>
              )}
            </div>

            <Link
              href={plan.href}
              style={{
                textAlign: 'center',
                padding: '13px',
                borderRadius: '10px',
                fontWeight: 600,
                fontSize: '14.5px',
                textDecoration: 'none',
                marginBottom: '28px',
                background: plan.popular ? 'var(--step-gradient-primary)' : 'transparent',
                color: plan.popular ? 'var(--step-bg-base)' : 'var(--step-text-primary)',
                border: plan.popular ? 'none' : '1px solid var(--step-border-strong)',
              }}
            >
              {plan.cta}
            </Link>

            <div
              style={{
                fontSize: '11px',
                letterSpacing: '0.08em',
                color: 'var(--step-text-faint)',
                marginBottom: '14px',
              }}
            >
              {t.featuresLabel}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {plan.features.map((f) => (
                <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14px', color: 'var(--step-text-secondary)' }}>
                  <span style={{ color: 'var(--step-status-success)', flexShrink: 0, lineHeight: '1.5' }}>✓</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div
        style={{
          padding: '0 clamp(20px, 5.5vw, 64px) clamp(56px, 9vw, 100px)',
          maxWidth: '900px',
          margin: '0 auto',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--step-text-primary)', marginBottom: '28px', textAlign: 'center' }}>
          {t.faqTitle}
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--step-border-default)' }}>
          {faqs.map((faq) => (
            <div key={faq.q} style={{ background: 'var(--step-bg-card)', padding: '20px 24px' }}>
              <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--step-text-primary)', marginBottom: '6px' }}>
                {faq.q}
              </div>
              <div style={{ fontSize: '14px', color: 'var(--step-text-tertiary)', lineHeight: '1.6' }}>{faq.a}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="step-container" style={{ paddingBottom: 'clamp(56px, 9vw, 100px)' }}>
        <div
          style={{
            background: 'var(--step-gradient-panel)',
            border: '1px solid var(--step-badge-border)',
            borderRadius: '20px',
            padding: 'clamp(28px, 5vw, 48px)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <div style={{ fontSize: 'clamp(21px, 3.5vw, 26px)', fontWeight: 700, color: 'var(--step-text-primary-strong)' }}>{t.bottomTitle}</div>
          <div style={{ fontSize: '15px', color: 'var(--step-text-secondary)' }}>{t.bottomBody}</div>
          <Link
            href={paths.auth.signUp}
            style={{
              background: 'var(--step-text-primary-strong)',
              color: 'var(--step-bg-base)',
              padding: '14px 28px',
              borderRadius: '100px',
              fontWeight: 600,
              fontSize: '15px',
              textDecoration: 'none',
            }}
          >
            {t.bottomCta}
          </Link>
        </div>
      </div>

      <LandingFooter />
    </div>
  )
}
