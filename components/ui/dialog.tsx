'use client'

import { Dialog as DialogPrimitive } from 'radix-ui'
import { cn } from '@/lib/utils'

/** Root dialog state/context provider (Radix `Dialog.Root`). */
export const Dialog = DialogPrimitive.Root
/** Element that opens the dialog when activated (Radix `Dialog.Trigger`). */
export const DialogTrigger = DialogPrimitive.Trigger

/**
 * Dialog content styled with the Step design system tokens.
 * By default (`preventClose`), does not show a close button and blocks closing
 * via outside click or Escape key — useful for modals that should only close
 * via an explicit action (e.g. a "Continue" button). Pass `preventClose={false}` for a
 * classic confirmation modal, closable via outside click / Escape (driven by
 * `onOpenChange` on the parent `Dialog`).
 */
export function DialogContent({
  className,
  children,
  style,
  preventClose = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & { preventClose?: boolean }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
      <DialogPrimitive.Content
        onPointerDownOutside={(e) => preventClose && e.preventDefault()}
        onInteractOutside={(e) => preventClose && e.preventDefault()}
        onEscapeKeyDown={(e) => preventClose && e.preventDefault()}
        className={cn(
          'fixed top-1/2 left-1/2 z-50 w-[min(92vw,440px)] -translate-x-1/2 -translate-y-1/2 outline-none',
          'border border-(--step-border-default) p-7',
          'shadow-[0_16px_48px_rgba(0,0,0,0.5)]',
          'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
          className,
        )}
        style={{ background: 'var(--step-bg-card)', borderRadius: 'var(--radius-lg)', ...style }}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

/** Accessible dialog title (Radix `Dialog.Title`). */
export const DialogTitle = DialogPrimitive.Title
/** Accessible dialog description (Radix `Dialog.Description`). */
export const DialogDescription = DialogPrimitive.Description
