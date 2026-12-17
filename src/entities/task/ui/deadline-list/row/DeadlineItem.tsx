import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDateTime } from '@/shared/lib'

export type DeadlineRow = {
  key: string
  title: string
  notebookTitle: string
  to: string
  deadlineAt: number
}

export function DeadlineItem({ entry, overdue }: { entry: DeadlineRow; overdue: boolean }) {
  const { title, notebookTitle, to, deadlineAt } = entry
  return (
    <li>
      <Link
        to={to}
        className="flex min-h-13 flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-lg px-1.5 py-2 hover:bg-slate-50"
      >
        <div className="min-w-0">
          <p className="wrap-anywhere text-sm font-semibold">{title}</p>
          <p className="wrap-anywhere text-xs text-stone-600">{notebookTitle}</p>
        </div>
        <span
          className={
            'flex items-center gap-2 text-xs font-semibold ' +
            (overdue ? 'text-red-700' : 'text-blue-800')
          }
        >
          <time dateTime={new Date(deadlineAt).toISOString()}>{formatDateTime(deadlineAt)}</time>
          <ArrowUpRight size={15} aria-hidden />
        </span>
      </Link>
    </li>
  )
}
