'use client'

import type { App } from '@/types/app'
import { TrashIcon } from '@phosphor-icons/react'

/** Palette d'accents pour les icônes d'app — un ton par app, choisi de façon déterministe. */
const APP_ICON_ACCENTS = [
  'var(--step-accent-indigo)',
  'var(--step-accent-violet)',
  'var(--step-accent-cyan)',
  'var(--step-accent-amber)',
  'var(--step-accent-orange)',
] as const

/** Choisit un accent stable pour une app à partir de son nom (même app = même couleur à chaque rendu). */
function getAppIconAccent(name: string): string {
  const sum = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return APP_ICON_ACCENTS[sum % APP_ICON_ACCENTS.length]
}

export interface AppCardProps {
  app: App
  /** Libellé de la légende au-dessus du statut (ex: "Statut"). */
  statusCaption: string
  /** Texte du statut de l'app (ex: "Actif" / "Inactif"). */
  statusText: string
  statusColor: string
  settingsLabel: string
  deleteLabel: string
  onDelete: (app: App) => void
}

/** Carte d'une app dans la liste `/dashboard/apps` — icône, nom, token masqué, statut et actions. */
export function AppCard({ app, statusCaption, statusText, statusColor, settingsLabel, deleteLabel, onDelete }: AppCardProps) {
  const accent = getAppIconAccent(app.name)

  return (
    <div
      className="step-card"
      style={{
        padding: '22px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: 0 }}>
        <div
          style={{
            width: '44px',
            height: '44px',
            borderRadius: 'var(--radius-lg)',
            background: `color-mix(in oklch, ${accent} 28%, var(--step-bg-card))`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '17px',
            fontWeight: 700,
            color: accent,
            flexShrink: 0,
          }}
        >
          {app.name.charAt(0).toUpperCase()}
        </div>
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontSize: '16px',
              fontWeight: 600,
              color: 'var(--step-text-primary)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {app.name}
          </div>
          <div
            style={{
              fontSize: '13px',
              color: 'var(--step-text-muted)',
              fontFamily: 'var(--font-jetbrains-mono)',
              marginTop: '3px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {app.token_prefix}••••••••
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          flexWrap: 'wrap',
          flexShrink: 0,
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12.5px', color: 'var(--step-text-muted)' }}>{statusCaption}</div>
          <div
            style={{
              fontSize: '13px',
              fontWeight: 600,
              color: statusColor,
              marginTop: '2px',
            }}
          >
            {statusText}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            style={{
              border: '1px solid var(--step-border-strong)',
              color: 'var(--step-text-secondary)',
              padding: '9px 16px',
              borderRadius: 'var(--radius-md)',
              fontSize: '13.5px',
              cursor: 'pointer',
              background: 'transparent',
              whiteSpace: 'nowrap',
            }}
          >
            {settingsLabel}
          </button>
          <button
            type="button"
            aria-label={deleteLabel}
            onClick={() => onDelete(app)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              border: '1px solid var(--step-border-strong)',
              color: 'var(--step-status-error)',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              background: 'transparent',
            }}
          >
            <TrashIcon size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
