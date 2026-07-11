'use client'

import { Dialog as DialogPrimitive } from 'radix-ui'
import { cn } from '@/lib/utils'

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger

/**
 * Contenu de dialog stylé aux tokens du design system Step.
 * Par défaut (`preventClose`), n'affiche pas de bouton de fermeture et bloque la fermeture
 * via clic extérieur ou touche Échap — utile pour les modales qui ne doivent se fermer que
 * via une action explicite (ex: bouton "Continuer"). Passer `preventClose={false}` pour une
 * modale de confirmation classique, fermable via clic extérieur / Échap (piloté par
 * `onOpenChange` sur le `Dialog` parent).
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

export const DialogTitle = DialogPrimitive.Title
export const DialogDescription = DialogPrimitive.Description
