/** Dashboard accent — `dev` (indigo, app default) or `admin` (amber). */
export type Accent = 'dev' | 'admin'

/** Matching solid accent color (`--step-accent-indigo` / `--step-accent-amber`). */
export function accentColor(accent: Accent = 'dev'): string {
  return accent === 'admin' ? 'var(--step-accent-amber)' : 'var(--step-accent-indigo)'
}

/** Matching accent gradient (`--step-gradient-primary` / `--step-gradient-admin`). */
export function accentGradient(accent: Accent = 'dev'): string {
  return accent === 'admin' ? 'var(--step-gradient-admin)' : 'var(--step-gradient-primary)'
}

/** Matching CTA utility class (`.btn-primary` / `.btn-primary-admin`). */
export function accentButtonClass(accent: Accent = 'dev'): string {
  return accent === 'admin' ? 'btn-primary-admin' : 'btn-primary'
}
