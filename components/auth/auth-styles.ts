/** Styles partagés par les formulaires `/auth/*`, alignés sur le design system Step. */

export const inputStyle: React.CSSProperties = {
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

export const ctaStyle: React.CSSProperties = {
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

export const labelStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'oklch(70% 0.02 264)',
  display: 'block',
  marginBottom: '8px',
}

export const errorTextStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'oklch(65% 0.18 30)',
  marginTop: '6px',
  marginBottom: '0',
}

export const apiErrorStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'oklch(65% 0.18 30)',
  marginBottom: '20px',
  fontFamily: 'var(--font-jetbrains-mono)',
}

export const titleStyle: React.CSSProperties = {
  fontSize: '22px',
  fontWeight: 700,
  color: 'oklch(96% 0.01 264)',
  marginBottom: '6px',
}

export const subtitleStyle: React.CSSProperties = {
  fontSize: '14px',
  color: 'oklch(60% 0.02 264)',
  marginBottom: '28px',
}

export const footNoteStyle: React.CSSProperties = {
  textAlign: 'center',
  marginTop: '22px',
  fontSize: '14px',
  color: 'oklch(60% 0.02 264)',
}

export const linkStyle: React.CSSProperties = {
  color: 'oklch(78% 0.14 275)',
  fontWeight: 600,
  textDecoration: 'none',
}
