'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries'
import { paths } from '@/paths'
import LandingNav from './landing-nav'
import LandingFooter from './landing-footer'

type Billing = 'monthly' | 'annual'

export default function PricingPage() {
  const { lang } = useLanguage()
  const t = DICT[lang].pricing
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
    <div style={{ width: '100%', minHeight: '100vh', background: '#0a0b0f' }}>
      <LandingNav />

      {/* Header */}
      <div
        style={{
          position: 'relative',
          padding: '72px 64px 56px',
          textAlign: 'center',
          overflow: 'hidden',
          maxWidth: '1440px',
          margin: '0 auto',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-160px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '900px',
            height: '400px',
            background: 'radial-gradient(ellipse at center, oklch(45% 0.16 275 / 0.3), transparent 70%)',
            filter: 'blur(10px)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '22px' }}>
          <div
            style={{
              fontSize: '14px',
              color: 'oklch(75% 0.14 275)',
              background: 'oklch(24% 0.05 275 / 0.5)',
              border: '1px solid oklch(40% 0.1 275 / 0.6)',
              padding: '7px 16px',
              borderRadius: '100px',
            }}
          >
            {t.badge}
          </div>

          <h1
            style={{
              fontSize: '42px',
              lineHeight: '1.2',
              color: 'oklch(97% 0.01 264)',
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
              color: 'oklch(65% 0.02 264)',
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
              border: '1px solid oklch(30% 0.01 264)',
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
                background: billing === 'monthly' ? 'oklch(65% 0.19 275)' : 'transparent',
                color: billing === 'monthly' ? '#0b0c10' : 'oklch(70% 0.02 264)',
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
                background: billing === 'annual' ? 'oklch(65% 0.19 275)' : 'transparent',
                color: billing === 'annual' ? '#0b0c10' : 'oklch(70% 0.02 264)',
              }}
            >
              {t.billingAnnual}
              <span
                style={{
                  fontSize: '11.5px',
                  fontWeight: 700,
                  padding: '2px 7px',
                  borderRadius: '5px',
                  background: billing === 'annual' ? 'rgba(10,11,15,0.18)' : 'oklch(30% 0.1 145)',
                  color: billing === 'annual' ? '#0b0c10' : 'oklch(85% 0.17 145)',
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
        style={{
          padding: '0 64px 100px',
          maxWidth: '1440px',
          margin: '0 auto',
          width: '100%',
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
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
                ? 'linear-gradient(180deg, oklch(20% 0.05 275), #0e0f16 40%)'
                : 'var(--step-bg-card)',
              border: plan.popular ? '1px solid oklch(50% 0.14 275)' : '1px solid var(--step-border-default)',
              borderRadius: '18px',
              padding: '32px',
              boxShadow: plan.popular ? '0 20px 60px oklch(30% 0.1 275 / 0.35)' : 'none',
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
                  color: '#0a0b0f',
                }}
              >
                {plan.badge}
              </div>
            )}

            <div style={{ fontSize: '18px', fontWeight: 700, color: 'oklch(96% 0.01 264)' }}>{plan.name}</div>
            <div style={{ fontSize: '14px', color: 'oklch(60% 0.02 264)', marginTop: '6px', minHeight: '38px' }}>
              {plan.desc}
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', margin: '20px 0 24px' }}>
              <span style={{ fontSize: '38px', fontWeight: 700, color: 'oklch(97% 0.01 264)', fontFamily: 'var(--font-jetbrains-mono)' }}>
                {plan.price === t.planEntPrice ? plan.price : `${t.currency}${plan.price}`}
              </span>
              {plan.priceSuffix && (
                <span style={{ fontSize: '14px', color: 'oklch(55% 0.02 264)' }}>{plan.priceSuffix}</span>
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
                color: plan.popular ? '#0a0b0f' : 'oklch(90% 0.01 264)',
                border: plan.popular ? 'none' : '1px solid oklch(32% 0.01 264)',
              }}
            >
              {plan.cta}
            </Link>

            <div
              style={{
                fontSize: '11px',
                letterSpacing: '0.08em',
                color: 'oklch(45% 0.02 264)',
                marginBottom: '14px',
              }}
            >
              {t.featuresLabel}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {plan.features.map((f) => (
                <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14px', color: 'oklch(82% 0.01 264)' }}>
                  <span style={{ color: 'oklch(70% 0.15 145)', flexShrink: 0, lineHeight: '1.5' }}>✓</span>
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
          padding: '0 64px 100px',
          maxWidth: '900px',
          margin: '0 auto',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'oklch(96% 0.01 264)', marginBottom: '28px', textAlign: 'center' }}>
          {t.faqTitle}
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--step-border-default)' }}>
          {faqs.map((faq) => (
            <div key={faq.q} style={{ background: 'var(--step-bg-card)', padding: '20px 24px' }}>
              <div style={{ fontSize: '15px', fontWeight: 600, color: 'oklch(94% 0.01 264)', marginBottom: '6px' }}>
                {faq.q}
              </div>
              <div style={{ fontSize: '14px', color: 'oklch(60% 0.02 264)', lineHeight: '1.6' }}>{faq.a}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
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
            background: 'linear-gradient(135deg, oklch(24% 0.06 275), oklch(20% 0.05 300))',
            border: '1px solid oklch(40% 0.1 275 / 0.6)',
            borderRadius: '20px',
            padding: '48px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <div style={{ fontSize: '26px', fontWeight: 700, color: 'oklch(97% 0.01 264)' }}>{t.bottomTitle}</div>
          <div style={{ fontSize: '15px', color: 'oklch(75% 0.02 264)' }}>{t.bottomBody}</div>
          <Link
            href={paths.auth.signUp}
            style={{
              background: 'oklch(97% 0.01 264)',
              color: '#0a0b0f',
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
