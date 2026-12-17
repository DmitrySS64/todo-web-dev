import { ArrowUpRight, Check, CircleCheck, ListTodo } from 'lucide-react'
import { LinkButton } from '@/shared/routing'
import { Button } from '@/shared/ui'
import { TaskDetails, type TaskDetailsProps } from '../task-card'

type Props = TaskDetailsProps & {
  notebookTitle: string
  priorityLabel: string
  to: string
  onComplete?: () => void
}

export function TaskSearchCard({
  notebookTitle,
  priorityLabel,
  to,
  onComplete,
  ...details
}: Props) {
  const Icon = details.completed ? CircleCheck : ListTodo
  return (
    <article
      className={
        'flex min-h-22 flex-wrap items-center gap-3 rounded-2xl border px-4 py-3 ' +
        (details.completed ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-white')
      }
    >
      <Icon
        className={'shrink-0 ' + (details.completed ? 'text-emerald-800' : 'text-slate-600')}
        size={20}
        aria-hidden
      />
      <div className="min-w-0 flex-1">
        <TaskDetails {...details}>
          <p className="wrap-anywhere text-xs text-stone-600">
            {notebookTitle} · {details.completed ? 'Завершено' : priorityLabel + ' приоритет'}
          </p>
        </TaskDetails>
      </div>
      <div className="ml-auto flex flex-wrap justify-end gap-2">
        {onComplete && (
          <Button
            variant="secondary"
            onClick={onComplete}
            aria-label={'Выполнить: ' + details.text}
          >
            <Check size={16} aria-hidden /> Выполнить
          </Button>
        )}
        <LinkButton to={to} variant="secondary" aria-label={'В блокноте: ' + details.text}>
          В блокноте <ArrowUpRight size={16} aria-hidden />
        </LinkButton>
      </div>
    </article>
  )
}
