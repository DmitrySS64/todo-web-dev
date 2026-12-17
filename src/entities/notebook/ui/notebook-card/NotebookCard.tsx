import { ArrowUpRight, NotebookText } from 'lucide-react'
import { memo } from 'react'
import { Link, type To } from 'react-router-dom'
import type { Notebook } from '@/shared/model/workspace'
import { buttonVariants, DateStamp, PriorityLabel } from '@/shared/ui'
import { notebookCardProps } from '../../lib/notebookCardProps'
import { card, cardIcon } from './cardVariants'

type Props = {
  to: To
  notebook: Notebook
  compact?: boolean
}

export const NotebookCard = memo(function NotebookCard({ to, notebook, compact }: Props) {
  const { title, updatedAt, priority, priorityLabel, active, completed } =
    notebookCardProps(notebook)
  const date = <DateStamp timestamp={updatedAt} label="Изменён" />
  const icon = (
    <span className={cardIcon({ priority: compact ? 'neutral' : priority })}>
      <NotebookText size={20} aria-hidden />
    </span>
  )

  if (compact) {
    return (
      <Link
        to={to}
        aria-label={'Открыть блокнот «' + title + '»'}
        className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 hover:border-blue-300"
      >
        {icon}
        <div className="min-w-0 flex-1">
          <h3 className="wrap-anywhere font-bold">{title}</h3>
          {date}
        </div>
        <span className={buttonVariants({ variant: 'secondary' })}>
          Открыть блокнот <ArrowUpRight size={16} aria-hidden />
        </span>
      </Link>
    )
  }

  return (
    <Link to={to} className={card({ priority })} aria-label={'Открыть блокнот «' + title + '»'}>
      <div className="flex items-center justify-between gap-3">
        {icon}
        <ArrowUpRight size={18} className="text-slate-600 group-hover:text-blue-800" aria-hidden />
      </div>
      <div>
        <h3 className="mb-1 wrap-anywhere text-xl font-bold tracking-tight">{title}</h3>
        {date}
      </div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-stone-600">
          {active} открыто · {completed} завершено
        </span>
        <PriorityLabel priority={priority}>{priorityLabel}</PriorityLabel>
      </div>
    </Link>
  )
})
