/** Accent palette for app icons — one shade per app, chosen deterministically. */
const APP_ICON_ACCENTS = [
  'var(--step-accent-indigo)',
  'var(--step-accent-violet)',
  'var(--step-accent-cyan)',
  'var(--step-accent-amber)',
  'var(--step-accent-orange)',
] as const

/** Picks a stable accent for an app from its name (same app = same color on every render). */
export function getAppIconAccent(name: string): string {
  const sum = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return APP_ICON_ACCENTS[sum % APP_ICON_ACCENTS.length]
}
