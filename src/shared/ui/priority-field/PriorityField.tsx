import type { ComponentProps } from 'react'
import { Select } from '../field'
import { FloatingLabel } from '../floating-label'
import type { PriorityTone } from '../priority-label'

type Props = ComponentProps<'select'> & {
  id: string
  options: readonly { value: PriorityTone; label: string }[]
}

export function PriorityField({ id, options, ...props }: Props) {
  return (
    <div className="relative min-w-0 pt-3">
      <FloatingLabel htmlFor={id}>Приоритет</FloatingLabel>
      <Select id={id} aria-label="Приоритет дела" {...props}>
        {options.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
    </div>
  )
}
