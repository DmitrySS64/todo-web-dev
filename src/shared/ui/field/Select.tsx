import type { ComponentProps } from 'react'
import { fieldClass } from './fieldClass'

type Props = ComponentProps<'select'> & VariantProps<typeof fieldClass>

export function Select({ appearance, className, ...props }: Props) {
  return <select className={fieldClass({ appearance, className })} {...props} />
}
import type { VariantProps } from 'class-variance-authority'
