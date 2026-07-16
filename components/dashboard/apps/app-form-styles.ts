/** Styles shared by app forms (`create-app.tsx`, `app-update-form.tsx`). */

/** Inline style for a form field label. */
export const labelStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'var(--step-text-secondary)',
  display: 'block',
  marginBottom: '8px',
}

/** Inline style for a form field validation error message. */
export const errorTextStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'var(--step-status-error)',
  marginTop: '6px',
}
