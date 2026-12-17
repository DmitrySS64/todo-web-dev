import { CalendarDays, Clock3 } from 'lucide-react'
import { useId } from 'react'
import { DeadlineItem, type DeadlineRow } from './row'

type Props = { overdue?: boolean; rows: DeadlineRow[] }

export function DeadlineList({ overdue = false, rows }: Props) {
  const headingId = useId()
  const Icon = overdue ? Clock3 : CalendarDays
  const title = overdue ? 'Просроченные' : 'На этой неделе'
  return (
    <section
      aria-labelledby={headingId}
      className={
        'min-w-0 rounded-2xl border bg-white p-3 ' +
        (overdue ? 'border-rose-200' : 'border-slate-200')
      }
    >
      <h2
        id={headingId}
        className={
          'mb-1 flex items-center gap-2 px-1.5 font-bold ' +
          (overdue ? 'text-red-700' : 'text-slate-900')
        }
      >
        <Icon size={18} className={overdue ? 'shrink-0' : 'shrink-0 text-blue-700'} aria-hidden />
        {title} · {rows.length}
      </h2>
      {rows.length ? (
        <ul className="divide-y divide-slate-200">
          {rows.map((entry) => (
            <DeadlineItem key={entry.key} entry={entry} overdue={overdue} />
          ))}
        </ul>
      ) : (
        <p className="px-1.5 py-2 text-sm text-stone-600">
          {overdue ? 'Просроченных дел нет' : 'До конца недели дел со сроком нет'}
        </p>
      )}
    </section>
  )
}
