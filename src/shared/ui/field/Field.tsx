import type { ReactNode } from 'react'

type Props = {
  id: string
  label: string
  error?: string
  children: ReactNode
}

export function Field({ id, label, error, children }: Props) {
  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-xs font-semibold text-slate-700">
        {label}
      </label>
      {children}
      {error && (
        <p id={id + '-error'} className="text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
