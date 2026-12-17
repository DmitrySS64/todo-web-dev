import type { ReactNode } from 'react'
import { DateStamp } from '../date-stamp'

export type TaskDetailsProps = {
  text: string
  createdAt: number
  deadlineAt?: number
  completed: boolean
}

export function TaskDetails({
  text,
  createdAt,
  deadlineAt,
  completed,
  children,
}: TaskDetailsProps & { children?: ReactNode }) {
  return (
    <div className="min-w-0 space-y-0.5">
      <p
        data-task-text
        className={
          'wrap-anywhere text-sm font-semibold ' +
          (completed ? 'text-stone-700 line-through' : 'text-slate-900')
        }
      >
        {text}
      </p>
      {children}
      <div className="flex flex-wrap gap-x-3 gap-y-1">
        <DateStamp timestamp={createdAt} label="Создано" />
        {deadlineAt !== undefined && (
          <DateStamp timestamp={deadlineAt} label="Дедлайн" kind="deadline" />
        )}
      </div>
    </div>
  )
}
