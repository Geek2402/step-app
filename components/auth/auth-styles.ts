/** Styles partagés par les formulaires `/auth/*`, alignés sur le design system Step (`DESIGN_SYSTEM.md`). */

export const inputStyle: React.CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  background: 'var(--step-bg-input)',
  border: '1px solid var(--step-border-strong)',
  borderRadius: '10px',
  padding: '14px 16px',
  color: 'var(--step-text-primary)',
  fontSize: '15px',
  fontFamily: 'inherit',
  outline: 'none',
}

export const ctaStyle: React.CSSProperties = {
  cursor: 'pointer',
  textAlign: 'center',
  background: 'var(--step-gradient-primary)',
  color: 'var(--step-bg-base)',
  padding: '14px',
  borderRadius: '10px',
  fontWeight: 600,
  fontSize: '15px',
  border: 'none',
  width: '100%',
}

export const labelStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'var(--step-text-secondary)',
  display: 'block',
  marginBottom: '8px',
}

export const errorTextStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'var(--step-status-error)',
  marginTop: '6px',
  marginBottom: '0',
}

export const apiErrorStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'var(--step-status-error)',
  marginBottom: '20px',
}

export const titleStyle: React.CSSProperties = {
  fontSize: '22px',
  fontWeight: 700,
  color: 'var(--step-text-primary)',
  marginBottom: '6px',
}

export const subtitleStyle: React.CSSProperties = {
  fontSize: '14px',
  color: 'var(--step-text-tertiary)',
  marginBottom: '28px',
}

export const footNoteStyle: React.CSSProperties = {
  textAlign: 'center',
  marginTop: '22px',
  fontSize: '14px',
  color: 'var(--step-text-secondary)',
}

export const linkStyle: React.CSSProperties = {
  color: 'var(--step-accent-indigo)',
  fontWeight: 600,
  textDecoration: 'none',
}
