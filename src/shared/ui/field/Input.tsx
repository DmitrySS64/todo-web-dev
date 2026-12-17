import type { ComponentProps } from 'react'
import { fieldClass } from './fieldClass'

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input className={fieldClass({ className })} {...props} />
}
