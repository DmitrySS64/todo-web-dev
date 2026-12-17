import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '../button'
import { Checkbox } from '../checkbox'
import { PriorityLabel, type PriorityTone } from '../priority-label'
import { TaskDetails, type TaskDetailsProps } from './TaskDetails'

type Props = TaskDetailsProps & {
  anchorId: string
  highlighted: boolean
  priority: PriorityTone
  priorityLabel: string
  onComplete: (completed: boolean) => void
  onEdit: () => void
  onDelete: () => void
}

export function TaskCard({
  anchorId,
  highlighted,
  priority,
  priorityLabel,
  onComplete,
  onEdit,
  onDelete,
  ...details
}: Props) {
  return (
    <div
      id={anchorId}
      role={highlighted ? 'group' : undefined}
      tabIndex={highlighted ? -1 : undefined}
      aria-label={highlighted ? 'Найденное дело: ' + details.text : undefined}
      className={
        'grid min-h-15 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 rounded-xl border p-2.5 motion-safe:animate-[enter_200ms_ease-out_both] xl:grid-cols-[auto_minmax(0,1fr)_auto] ' +
        (highlighted ? 'border-blue-700 bg-blue-50' : 'border-slate-200 bg-white')
      }
    >
      <Checkbox
        checked={details.completed}
        aria-label={'Выполнено: ' + details.text}
        onChange={(event) => onComplete(event.target.checked)}
      />
      <div className="min-w-0">
        {highlighted && <p className="text-xs font-semibold text-blue-800">Найденное дело</p>}
        <TaskDetails {...details} />
      </div>
      <div className="col-start-2 flex flex-wrap items-center justify-end gap-1 xl:col-start-3">
        {!details.completed && <PriorityLabel priority={priority}>{priorityLabel}</PriorityLabel>}
        <Button
          size="icon"
          variant="secondary"
          aria-label={'Редактировать дело: ' + details.text}
          title="Редактировать дело"
          onClick={onEdit}
        >
          <Pencil size={16} aria-hidden />
        </Button>
        <Button
          size="icon"
          variant="secondary"
          aria-label={'Удалить дело: ' + details.text}
          title="Удалить дело"
          onClick={onDelete}
        >
          <Trash2 size={16} aria-hidden />
        </Button>
      </div>
    </div>
  )
}
