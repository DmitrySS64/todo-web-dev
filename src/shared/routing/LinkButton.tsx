import type { VariantProps } from 'class-variance-authority'
import { Link, type LinkProps } from 'react-router-dom'
import { buttonVariants } from '@/shared/ui/button'

type Props = LinkProps & VariantProps<typeof buttonVariants>

export function LinkButton({ variant, size, className, ...props }: Props) {
  return <Link className={buttonVariants({ variant, size, className })} {...props} />
}
