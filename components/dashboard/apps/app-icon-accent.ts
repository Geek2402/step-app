/** Palette d'accents pour les icônes d'app — un ton par app, choisi de façon déterministe. */
const APP_ICON_ACCENTS = [
  'var(--step-accent-indigo)',
  'var(--step-accent-violet)',
  'var(--step-accent-cyan)',
  'var(--step-accent-amber)',
  'var(--step-accent-orange)',
] as const

/** Choisit un accent stable pour une app à partir de son nom (même app = même couleur à chaque rendu). */
export function getAppIconAccent(name: string): string {
  const sum = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return APP_ICON_ACCENTS[sum % APP_ICON_ACCENTS.length]
}
