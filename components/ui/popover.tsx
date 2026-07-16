'use client'

import { Popover as PopoverPrimitive } from 'radix-ui'
import { cn } from '@/lib/utils'

/** Root popover state/context provider (Radix `Popover.Root`). */
export const Popover = PopoverPrimitive.Root
/** Element that opens the popover when activated (Radix `Popover.Trigger`). */
export const PopoverTrigger = PopoverPrimitive.Trigger
/** Element the popover content positions itself against (Radix `Popover.Anchor`). */
export const PopoverAnchor = PopoverPrimitive.Anchor

/** Popover content styled with the Step design system tokens. */
export function PopoverContent({
  className,
  style,
  align = 'start',
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'z-50 min-w-45 overflow-hidden p-1.5 outline-none border border-(--step-border-default)',
          'shadow-[0_8px_24px_rgba(0,0,0,0.35)]',
          'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
          className,
        )}
        style={{ background: 'var(--step-bg-card)', borderRadius: 'var(--radius-lg)', ...style }}
        {...props}
      />
    </PopoverPrimitive.Portal>
  )
}
