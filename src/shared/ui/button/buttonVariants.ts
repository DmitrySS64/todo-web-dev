import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-blue-700 text-white hover:bg-blue-800',
        secondary: 'bg-slate-100 text-slate-700 hover:bg-slate-200',
        ghost: 'text-slate-700 hover:bg-slate-100',
      },
      size: {
        md: 'min-h-11 px-3 py-2',
        lg: 'min-h-12 px-5 py-3',
        icon: 'size-9 shrink-0',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)
