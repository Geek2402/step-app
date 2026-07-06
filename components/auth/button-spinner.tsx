/** Spinner affiché dans les boutons submit pendant l'envoi d'un formulaire (`isSubmitting`). */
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
