'use client'

import { useState } from 'react'
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { accentColor, accentGradient, type Accent } from '@/lib/ui/accent'

export interface DateRange {
  from: Date
  to: Date
}

export interface CalendarRangeProps {
  value: DateRange
  onChange: (range: DateRange) => void
  /** Appelé uniquement quand une plage complète vient d'être choisie (2ème clic) — utile pour fermer un dropdown. */
  onRangeComplete?: (range: DateRange) => void
  locale: 'fr' | 'en'
  prevMonthLabel: string
  nextMonthLabel: string
  className?: string
  /** Accent des jours sélectionnés — `dev` (indigo, défaut) ou `admin` (ambre). */
  accent?: Accent
}

function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

function addMonths(date: Date, delta: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + delta, 1)
}

function startOfDay(date: Date): Date {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

/** Grille des jours d'un mois donné, avec `null` pour les cases vides avant le 1er (semaine commençant le lundi). */
function buildMonthDays(month: Date): (Date | null)[] {
  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const firstDay = new Date(year, monthIndex, 1)
  const leadingBlanks = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const days: (Date | null)[] = new Array(leadingBlanks).fill(null)
  for (let d = 1; d <= daysInMonth; d++) days.push(new Date(year, monthIndex, d))
  return days
}

function getWeekdayLabels(locale: string): string[] {
  const fmt = new Intl.DateTimeFormat(locale, { weekday: 'short' })
  // 2024-01-01 est un lundi — base pratique pour une semaine commençant le lundi.
  return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(2024, 0, 1 + i)))
}

function formatMonthYear(month: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(month)
}

/**
 * Calendrier stylisé (design system Step) affichant deux mois côte à côte pour la
 * sélection d'une date ou d'une plage de dates. Un seul jeu de boutons précédent/suivant
 * fait défiler les deux mois ensemble.
 */
export function CalendarRange({
  value,
  onChange,
  onRangeComplete,
  locale,
  prevMonthLabel,
  nextMonthLabel,
  className,
  accent = 'dev',
}: CalendarRangeProps) {
  const [baseMonth, setBaseMonth] = useState(() => startOfMonth(value.from))
  const [draftFrom, setDraftFrom] = useState<Date | null>(null)

  const localeTag = locale === 'fr' ? 'fr-FR' : 'en-US'
  const weekdayLabels = getWeekdayLabels(localeTag)
  const rightMonth = addMonths(baseMonth, 1)

  const handleDayClick = (day: Date) => {
    if (!draftFrom) {
      setDraftFrom(day)
      onChange({ from: day, to: day })
      return
    }
    const from = day < draftFrom ? day : draftFrom
    const to = day < draftFrom ? draftFrom : day
    setDraftFrom(null)
    onChange({ from, to })
    onRangeComplete?.({ from, to })
  }

  const from = startOfDay(value.from)
  const to = startOfDay(value.to)

  const dayState = (day: Date) => {
    const dayStart = startOfDay(day)
    const isStart = isSameDay(dayStart, from)
    const isEnd = isSameDay(dayStart, to)
    const inRange = dayStart > from && dayStart < to
    return { isStart, isEnd, inRange }
  }

  return (
    <div className={cn('select-none', className)}>
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          aria-label={prevMonthLabel}
          onClick={() => setBaseMonth((m) => addMonths(m, -1))}
          className="flex items-center justify-center w-7 h-7 rounded-(--radius-md) border border-(--step-border-strong) bg-transparent text-(--step-text-secondary) cursor-pointer hover:bg-(--step-bg-input)"
        >
          <CaretLeftIcon size={14} weight="bold" />
        </button>
        <div className="flex-1 flex items-center justify-around px-2">
          <span className="text-[13.5px] font-semibold text-(--step-text-primary) capitalize">
            {formatMonthYear(baseMonth, localeTag)}
          </span>
          <span className="text-[13.5px] font-semibold text-(--step-text-primary) capitalize">
            {formatMonthYear(rightMonth, localeTag)}
          </span>
        </div>
        <button
          type="button"
          aria-label={nextMonthLabel}
          onClick={() => setBaseMonth((m) => addMonths(m, 1))}
          className="flex items-center justify-center w-7 h-7 rounded-(--radius-md) border border-(--step-border-strong) bg-transparent text-(--step-text-secondary) cursor-pointer hover:bg-(--step-bg-input)"
        >
          <CaretRightIcon size={14} weight="bold" />
        </button>
      </div>

      <div className="flex gap-6">
        {[baseMonth, rightMonth].map((month, i) => (
          <div key={i} className="flex flex-col gap-1">
            <div className="grid grid-cols-7 gap-1 mb-1">
              {weekdayLabels.map((label, wi) => (
                <div
                  key={wi}
                  className="w-8 text-center text-[11px] font-medium uppercase tracking-[0.06em] text-(--step-text-muted)"
                >
                  {label}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {buildMonthDays(month).map((day, di) => {
                if (!day) return <div key={di} className="w-8 h-8" />
                const { isStart, isEnd, inRange } = dayState(day)
                const isEdge = isStart || isEnd
                return (
                  <button
                    key={di}
                    type="button"
                    onClick={() => handleDayClick(day)}
                    className={cn(
                      'w-8 h-8 rounded-(--radius-md) text-[13px] font-medium cursor-pointer transition-colors',
                      isEdge
                        ? 'text-(--step-bg-base) font-semibold'
                        : inRange
                          ? 'text-(--step-text-primary)'
                          : 'text-(--step-text-secondary) hover:bg-(--step-bg-input)',
                    )}
                    style={{
                      background: isEdge
                        ? accentGradient(accent)
                        : inRange
                          ? `color-mix(in oklch, ${accentColor(accent)} 18%, transparent)`
                          : 'transparent',
                    }}
                  >
                    {day.getDate()}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
