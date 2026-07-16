/**
 * Styles shared by the status pages (`components/status/*-content.tsx`).
 */

/** Large gradient-filled status code display (e.g. "404", "503") shown atop a status page. */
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
