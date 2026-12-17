import type { ReactNode } from 'react'

type Props = { message: string; icon?: ReactNode; children?: ReactNode; dashed?: boolean }

export function EmptyState({ message, icon, children, dashed = false }: Props) {
  return (
    <div
      className={
        'grid min-h-30 place-content-center justify-items-center gap-2 rounded-xl border border-slate-300 px-4 py-6 text-center text-slate-600 ' +
        (dashed ? 'border-dashed' : 'bg-white')
      }
    >
      {icon}
      <p className="text-sm">{message}</p>
      {children}
    </div>
  )
}
