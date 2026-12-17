import { CalendarDays, Clock3 } from 'lucide-react'
import { formatDateTime } from '@/shared/lib'

type Props = { timestamp: number; label?: string; kind?: 'date' | 'deadline' }

export function DateStamp({ timestamp, label, kind = 'date' }: Props) {
  const Icon = kind === 'deadline' ? CalendarDays : Clock3
  return (
    <span
      className={
        'inline-flex min-w-0 items-start gap-1.5 text-xs ' +
        (kind === 'deadline' ? 'text-blue-800' : 'text-stone-600')
      }
    >
      <Icon className="mt-0.5 shrink-0" size={13} aria-hidden />
      <time dateTime={new Date(timestamp).toISOString()}>
        {label && label + ' '}
        {formatDateTime(timestamp)}
      </time>
    </span>
  )
}
