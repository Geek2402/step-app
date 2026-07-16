/** Spinner shown in submit buttons while a form is being sent (`isSubmitting`). */
export default function ButtonSpinner() {
  return (
    <span
      className="animate-spin"
      style={{
        display: 'inline-block',
        width: '18px',
        height: '18px',
        borderRadius: '50%',
        border: '2px solid currentColor',
        borderTopColor: 'transparent',
        opacity: 0.85,
      }}
    />
  )
}
