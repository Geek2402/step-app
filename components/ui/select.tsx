'use client'

import { Select as SelectPrimitive } from 'radix-ui'
import { CaretDownIcon, CaretUpIcon, CheckIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { accentColor, type Accent } from '@/lib/ui/accent'

/** Root select state/context provider (Radix `Select.Root`). */
export const Select = SelectPrimitive.Root
/** Displays the currently selected value, or the placeholder (Radix `Select.Value`). */
export const SelectValue = SelectPrimitive.Value
/** Groups related `SelectItem`s together (Radix `Select.Group`). */
export const SelectGroup = SelectPrimitive.Group

/** Select trigger — same tokens as `.step-input` (background, border, radius, text size). */
export function SelectTrigger({
  className,
  children,
  accent = 'dev',
  style,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & { accent?: Accent }) {
  return (
    <SelectPrimitive.Trigger
      className={cn(
        'inline-flex items-center justify-between gap-2 outline-none cursor-pointer',
        'bg-(--step-bg-input) border border-(--step-border-strong) rounded-(--radius-md)',
        'px-2.5 py-1.5 text-[13px] font-medium text-(--step-text-primary) font-mono',
        'focus:border-(--select-accent)',
        'data-[placeholder]:text-(--step-text-faint)',
        'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
        className,
      )}
      style={{ ...style, ['--select-accent' as string]: accentColor(accent) }}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon className="text-(--step-text-tertiary)">
        <CaretDownIcon size={13} weight="bold" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

/** Select dropdown panel — same tokens as `PopoverContent`/`DialogContent`. */
export function SelectContent({
  className,
  children,
  position = 'popper',
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        position={position}
        sideOffset={sideOffset}
        className={cn(
          'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden outline-none',
          'bg-(--step-bg-card) border border-(--step-border-default) rounded-(--radius-lg) p-1',
          'shadow-[0_8px_24px_rgba(0,0,0,0.35)]',
          'max-h-[min(320px,var(--radix-select-content-available-height))]',
          'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
          className,
        )}
        {...props}
      >
        <SelectPrimitive.ScrollUpButton className="flex items-center justify-center py-1 text-(--step-text-tertiary)">
          <CaretUpIcon size={12} />
        </SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport className="max-h-[calc(min(320px,var(--radix-select-content-available-height))-8px)] overflow-y-auto">
          {children}
        </SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton className="flex items-center justify-center py-1 text-(--step-text-tertiary)">
          <CaretDownIcon size={12} />
        </SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

/** Select option — mono text (numeric values), checked in accent `dev` (indigo, default) or `admin` (amber). */
export function SelectItem({
  className,
  children,
  accent = 'dev',
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item> & { accent?: Accent }) {
  return (
    <SelectPrimitive.Item
      className={cn(
        'relative flex cursor-pointer select-none items-center justify-between gap-3 outline-none',
        'rounded-(--radius-sm) px-3 py-2 text-[13px] font-mono text-(--step-text-secondary)',
        'data-[highlighted]:bg-(--step-bg-input) data-[highlighted]:text-(--step-text-primary)',
        'data-[state=checked]:text-(--step-text-primary) data-[state=checked]:font-semibold',
        'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator style={{ color: accentColor(accent) }}>
        <CheckIcon size={14} weight="bold" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}
