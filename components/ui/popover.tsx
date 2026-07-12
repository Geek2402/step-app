'use client'

import { Popover as PopoverPrimitive } from 'radix-ui'
import { cn } from '@/lib/utils'

export const Popover = PopoverPrimitive.Root
export const PopoverTrigger = PopoverPrimitive.Trigger
export const PopoverAnchor = PopoverPrimitive.Anchor

/** Contenu de popover stylé aux tokens du design system Step. */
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
