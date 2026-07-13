/** Accent de dashboard — `dev` (indigo, défaut de l'app) ou `admin` (ambre). */
export type Accent = 'dev' | 'admin'

/** Couleur d'accent unie correspondante (`--step-accent-indigo` / `--step-accent-amber`). */
export function accentColor(accent: Accent = 'dev'): string {
  return accent === 'admin' ? 'var(--step-accent-amber)' : 'var(--step-accent-indigo)'
}

/** Dégradé d'accent correspondant (`--step-gradient-primary` / `--step-gradient-admin`). */
export function accentGradient(accent: Accent = 'dev'): string {
  return accent === 'admin' ? 'var(--step-gradient-admin)' : 'var(--step-gradient-primary)'
}

/** Classe utilitaire CTA correspondante (`.btn-primary` / `.btn-primary-admin`). */
export function accentButtonClass(accent: Accent = 'dev'): string {
  return accent === 'admin' ? 'btn-primary-admin' : 'btn-primary'
}
