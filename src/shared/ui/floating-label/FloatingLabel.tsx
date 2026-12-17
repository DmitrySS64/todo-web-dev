import type { ComponentProps } from 'react'

export function FloatingLabel({ children, ...props }: Omit<ComponentProps<'label'>, 'className'>) {
  return (
    <label
      className="absolute top-3 left-2.5 z-10 -translate-y-1/2 rounded bg-white px-1 text-xs font-semibold whitespace-nowrap text-slate-700"
      {...props}
    >
      {children}
    </label>
  )
}
