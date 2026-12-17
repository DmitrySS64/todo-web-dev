import type { ComponentProps } from 'react'
import { Field, Select } from '../field'
import type { PriorityTone } from '../priority-label'

type Props = ComponentProps<'select'> & {
  id: string
  options: readonly { value: PriorityTone; label: string }[]
}

export function PriorityField({ id, options, ...props }: Props) {
  return (
    <Field id={id} label="Приоритет">
      <Select id={id} {...props}>
        {options.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
    </Field>
  )
}
