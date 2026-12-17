import { cva } from 'class-variance-authority'
import type { ReactNode } from 'react'

export type PriorityTone = 'low' | 'medium' | 'high'

const priorityBadge = cva('inline-flex rounded-full px-2.5 py-1 text-xs font-semibold', {
  variants: {
    priority: {
      low: 'bg-emerald-100 text-emerald-900',
      medium: 'bg-amber-100 text-amber-900',
      high: 'bg-rose-100 text-rose-900',
    },
  },
})

export function PriorityLabel({
  priority,
  children,
}: {
  priority: PriorityTone
  children: ReactNode
}) {
  return <span className={priorityBadge({ priority })}>{children}</span>
}
