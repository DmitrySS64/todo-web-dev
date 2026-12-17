import { cva } from 'class-variance-authority'

export const fieldClass = cva(
  'min-h-11 min-w-0 w-full rounded-xl border px-3 py-2 text-sm placeholder:text-stone-500 aria-invalid:border-red-600',
  {
    variants: {
      appearance: {
        field: 'border-slate-300 bg-white text-slate-900',
        control: 'border-slate-100 bg-slate-100 font-semibold text-slate-700 hover:bg-slate-200',
      },
    },
    defaultVariants: { appearance: 'field' },
  },
)
