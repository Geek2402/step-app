'use client'

import LandingNav from './landing-nav'
import LandingHero from './landing-hero'
import LandingHowItWorks from './landing-how-it-works'
import LandingFooter from './landing-footer'

/** `/` landing page — composes the nav, hero, "how it works" section, and footer. */
export default function LandingPage() {
  return (
    <div style={{ width: '100%', minHeight: '100vh', background: '#0a0b0f' }}>
      <LandingNav />
      <LandingHero />
      <LandingHowItWorks />
      <LandingFooter />
    </div>
  )
}
