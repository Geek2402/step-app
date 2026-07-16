/** Styles shared by the `/auth/*` forms, aligned with the Step design system (`DESIGN_SYSTEM.md`). */

/** Style for standard text/email/password inputs in auth forms. */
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

/** Style for the primary full-width call-to-action button. */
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

/** Style for form field labels. */
export const labelStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'var(--step-text-secondary)',
  display: 'block',
  marginBottom: '8px',
}

/** Style for a field-level validation error message. */
export const errorTextStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'var(--step-status-error)',
  marginTop: '6px',
  marginBottom: '0',
}

/** Style for a form-level API error/success message. */
export const apiErrorStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'var(--step-status-error)',
  marginBottom: '20px',
}

/** Style for the form title. */
export const titleStyle: React.CSSProperties = {
  fontSize: '22px',
  fontWeight: 700,
  color: 'var(--step-text-primary)',
  marginBottom: '6px',
}

/** Style for the form subtitle. */
export const subtitleStyle: React.CSSProperties = {
  fontSize: '14px',
  color: 'var(--step-text-tertiary)',
  marginBottom: '28px',
}

/** Style for the small note/link row below the form. */
export const footNoteStyle: React.CSSProperties = {
  textAlign: 'center',
  marginTop: '22px',
  fontSize: '14px',
  color: 'var(--step-text-secondary)',
}

/** Style for inline text links in auth forms. */
export const linkStyle: React.CSSProperties = {
  color: 'var(--step-accent-indigo)',
  fontWeight: 600,
  textDecoration: 'none',
}
