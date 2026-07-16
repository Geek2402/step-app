'use client'

import { useState } from 'react'
import { CalendarBlankIcon } from '@phosphor-icons/react'
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover'
import { CalendarRange, type DateRange } from '@/components/ui/calendar'
import type { Accent } from '@/lib/ui/accent'

/** Props for {@link DateRangePicker}. */
export interface DateRangePickerProps {
  value: DateRange
  onChange: (range: DateRange) => void
  locale: 'fr' | 'en'
  label: string
  prevMonthLabel: string
  nextMonthLabel: string
  /** Accent of the calendar — `dev` (indigo, default) or `admin` (amber). */
  accent?: Accent
}

/**
 * Formats a date range as a short localized string, e.g. "Jan 1, 2026 – Jan 2, 2026".
 * @param range - The date range to format.
 * @param localeTag - BCP 47 locale tag (e.g. `'fr-FR'`, `'en-US'`).
 * @returns The formatted range string.
 */
function formatRange(range: DateRange, localeTag: string): string {
  const fmt = new Intl.DateTimeFormat(localeTag, { day: 'numeric', month: 'short', year: 'numeric' })
  return `${fmt.format(range.from)} – ${fmt.format(range.to)}`
}

/**
 * Trigger button displaying the selected date range, opening the calendar
 * (`CalendarRange`) in a dropdown. Closes automatically once the full range is chosen.
 */
export function DateRangePicker({ value, onChange, locale, label, prevMonthLabel, nextMonthLabel, accent = 'dev' }: DateRangePickerProps) {
  const [open, setOpen] = useState(false)
  const localeTag = locale === 'fr' ? 'fr-FR' : 'en-US'

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={label}
          className="inline-flex items-center gap-2 bg-(--step-bg-input) border border-(--step-border-strong) rounded-(--radius-md) px-3 py-2 text-[13px] font-medium text-(--step-text-primary) font-mono cursor-pointer hover:border-(--step-accent-indigo)"
        >
          <CalendarBlankIcon size={15} className="text-(--step-text-tertiary)" />
          {formatRange(value, localeTag)}
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="p-4">
        <CalendarRange
          value={value}
          onChange={onChange}
          onRangeComplete={() => setOpen(false)}
          locale={locale}
          prevMonthLabel={prevMonthLabel}
          nextMonthLabel={nextMonthLabel}
          accent={accent}
        />
      </PopoverContent>
    </Popover>
  )
}
