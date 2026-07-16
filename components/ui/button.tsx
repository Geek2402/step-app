import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import type { Icon as PhosphorIcon } from '@phosphor-icons/react'

import { cn } from '@/lib/utils'

/** Class Variance Authority styles for `Button` — `variant` and `size` drive the Tailwind classes applied. */
const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-semibold outline-none select-none cursor-pointer transition-[filter,background-color,opacity] hover:brightness-110 active:brightness-95 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'btn-primary border-none',
        'primary-admin': 'btn-primary-admin border-none',
        outline:
          'rounded-(--radius-md) border border-(--step-border-strong) bg-transparent text-(--step-text-secondary) hover:bg-(--step-bg-input) hover:brightness-100',
        ghost:
          'rounded-(--radius-md) border-none bg-transparent text-(--step-text-secondary) hover:bg-(--step-bg-input) hover:brightness-100',
        destructive: 'rounded-(--radius-md) border-none bg-(--step-status-error) text-(--step-bg-base)',
      },
      size: {
        sm: 'h-[34px] px-4 text-[13px]',
        default: 'h-10 px-[18px] text-[13.5px]',
        lg: 'h-[48px] px-5 text-[15px]',
        icon: 'size-9 px-0',
        'icon-sm': 'size-8 px-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
)

export interface ButtonProps extends React.ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
  /** Renders the single child element in place of a `<button>`, merging button props/classes onto it (Radix `Slot`). */
  asChild?: boolean
  /** Phosphor icon shown to the left of the text (ignored if `asChild`, in which case the single child must include it itself). */
  icon?: PhosphorIcon
}

/**
 * Step design system button. Variants: `primary` (indigo, default — dev dashboard),
 * `primary-admin` (amber — admin surfaces), `outline`, `ghost`, and `destructive`.
 */
function Button({ className, variant, size, asChild = false, icon: Icon, children, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp data-slot="button" data-variant={variant} data-size={size} className={cn(buttonVariants({ variant, size, className }))} {...props}>
      {asChild ? (
        children
      ) : (
        <>
          {Icon && <Icon size={16} weight="bold" />}
          {children}
        </>
      )}
    </Comp>
  )
}

export { Button, buttonVariants }