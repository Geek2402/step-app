'use client'

import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { accentGradient, type Accent } from '@/lib/ui/accent'
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'

export interface PaginationProps {
  page: number
  totalPages: number
  perPage: number
  perPageOptions: readonly number[]
  perPageLabel: string
  prevLabel: string
  nextLabel: string
  onPageChange: (page: number) => void
  onPerPageChange: (perPage: number) => void
  /** Accent du badge de page courante et du select — `dev` (indigo, défaut) ou `admin` (ambre). */
  accent?: Accent
}

/**
 * Barre de pagination générique — sélecteur de nombre par page, boutons précédent/suivant
 * et décompte de la page courante. Collée en bas de son conteneur (`sticky bottom-0`).
 */
export function Pagination({
  page,
  totalPages,
  perPage,
  perPageOptions,
  perPageLabel,
  prevLabel,
  nextLabel,
  onPageChange,
  onPerPageChange,
  accent = 'dev',
}: PaginationProps) {
  return (
    <div
      style={{
        position: 'sticky',
        bottom: 0,
        zIndex: 5,
        marginTop: '20px',
        padding: '16px 4px 4px',
        background: 'var(--step-bg-base)',
        borderTop: '1px solid var(--step-border-default)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '13px', color: 'var(--step-text-tertiary)' }}>{perPageLabel}</span>
        <Select value={String(perPage)} onValueChange={(v) => onPerPageChange(Number(v))}>
          <SelectTrigger accent={accent}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {perPageOptions.map((n) => (
              <SelectItem key={n} value={String(n)} accent={accent}>
                {n}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <button
          type="button"
          aria-label={prevLabel}
          disabled={page <= 1}
          onClick={() => onPageChange(Math.max(1, page - 1))}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '32px',
            height: '32px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--step-border-strong)',
            background: 'transparent',
            color: page <= 1 ? 'var(--step-text-faint)' : 'var(--step-text-secondary)',
            cursor: page <= 1 ? 'not-allowed' : 'pointer',
          }}
        >
          <CaretLeftIcon size={16} weight="bold" />
        </button>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '13.5px',
            color: 'var(--step-text-secondary)',
            fontFamily: 'var(--font-jetbrains-mono)',
          }}
        >
          <span
            style={{
              background: accentGradient(accent),
              color: 'var(--step-bg-base)',
              fontWeight: 700,
              borderRadius: 'var(--radius-md)',
              padding: '4px 10px',
            }}
          >
            {page}
          </span>
          <span>/ {totalPages}</span>
        </div>

        <button
          type="button"
          aria-label={nextLabel}
          disabled={page >= totalPages}
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '32px',
            height: '32px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--step-border-strong)',
            background: 'transparent',
            color: page >= totalPages ? 'var(--step-text-faint)' : 'var(--step-text-secondary)',
            cursor: page >= totalPages ? 'not-allowed' : 'pointer',
          }}
        >
          <CaretRightIcon size={16} weight="bold" />
        </button>
      </div>
    </div>
  )
}
