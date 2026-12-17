import { cva } from 'class-variance-authority'

export const priorityChoiceVariants = cva(
  'flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium has-checked:ring-1 has-checked:ring-current',
  {
    variants: {
      priority: {
        low: 'border-emerald-200 bg-emerald-50 text-emerald-900',
        medium: 'border-amber-200 bg-amber-50 text-amber-900',
        high: 'border-rose-200 bg-rose-50 text-rose-900',
      },
    },
  },
)
