import type { ComponentProps, ReactNode } from 'react'
import type { PriorityTone } from '../priority-label'
import { priorityChoiceVariants } from './priorityChoiceVariants'

type Props = ComponentProps<'input'> & { value: PriorityTone; children: ReactNode }

export function PriorityChoice({ value, children, ...props }: Props) {
  return (
    <label className={priorityChoiceVariants({ priority: value })}>
      <input type="radio" value={value} className="size-4 shrink-0 accent-current" {...props} />
      {children}
    </label>
  )
}
