import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { buttonVariants } from '../button'

type Props = {
  title: string
  description?: string
  onClose: () => void
  children: ReactNode
}

export function Modal({ title, description, onClose, children }: Props) {
  const [trigger] = useState(() => document.activeElement as HTMLElement | null)
  const content = useRef<HTMLDivElement>(null)

  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-30 bg-stone-950/45 motion-safe:animate-[fade-in_180ms_ease-out_both]" />
        <Dialog.Content
          ref={content}
          {...(!description && { 'aria-describedby': undefined })}
          className="fixed inset-x-4 top-1/2 z-40 mx-auto max-h-[85dvh] max-w-lg -translate-y-1/2 overflow-auto rounded-3xl border border-stone-200 bg-white p-5 shadow-xl motion-safe:animate-[enter_200ms_ease-out_both] sm:p-7"
          onOpenAutoFocus={(event) => {
            const field = content.current?.querySelector<HTMLElement>('[data-initial-focus]')
            if (field) {
              event.preventDefault()
              field.focus()
            }
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            if (document.activeElement === document.body && trigger?.isConnected) trigger.focus()
          }}
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <Dialog.Title className="wrap-anywhere text-xl font-bold tracking-tight text-stone-950">
                {title}
              </Dialog.Title>
              {description && (
                <Dialog.Description className="mt-2 wrap-anywhere text-sm text-stone-600">
                  {description}
                </Dialog.Description>
              )}
            </div>
            <Dialog.Close
              aria-label="Закрыть окно"
              className={buttonVariants({
                variant: 'secondary',
                size: 'icon',
                className: '-mr-2 -mt-2',
              })}
            >
              <X size={18} aria-hidden />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
