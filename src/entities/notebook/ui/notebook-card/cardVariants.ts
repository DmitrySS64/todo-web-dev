import { cva } from 'class-variance-authority'

export const cardIcon = cva('grid size-10 shrink-0 place-items-center rounded-xl', {
  variants: {
    priority: {
      low: 'bg-emerald-100 text-emerald-900',
      medium: 'bg-amber-100 text-amber-900',
      high: 'bg-rose-100 text-rose-900',
      neutral: 'bg-blue-100 text-blue-800',
    },
  },
})

export const card = cva(
  'group flex h-full min-h-49 flex-col gap-4 rounded-2xl border border-slate-200 border-t-4 bg-white p-4 transition-shadow hover:shadow-md motion-safe:animate-[enter_230ms_ease-out_both]',
  {
    variants: {
      priority: {
        low: 'border-t-emerald-600',
        medium: 'border-t-amber-500',
        high: 'border-t-rose-500',
      },
    },
  },
)
