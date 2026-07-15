/** Styles partagés par les pages d'état (`components/status/*-content.tsx`). */

export const codeStyle: React.CSSProperties = {
  fontFamily: 'var(--font-jetbrains-mono)',
  fontSize: 'clamp(40px, 9vw, 56px)',
  fontWeight: 700,
  lineHeight: 1,
  marginBottom: '16px',
  background: 'var(--step-gradient-primary)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
}
