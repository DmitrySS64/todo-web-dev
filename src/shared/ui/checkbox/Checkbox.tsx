import type { ComponentProps } from 'react'

export function Checkbox(props: Omit<ComponentProps<'input'>, 'type' | 'className'>) {
  return <input type="checkbox" className="size-5 cursor-pointer accent-emerald-800" {...props} />
}
