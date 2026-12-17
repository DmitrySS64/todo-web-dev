import { useEffect, useMemo, useState } from 'react'
import {
  DeadlineList,
  getDeadlineGroups,
  type DeadlineRow,
  type DeadlineTask,
} from '@/entities/task'
import { notebookPath } from '@/shared/lib'
import type { Notebook } from '@/shared/model/workspace'

function toDeadlineRow({ notebook, task }: DeadlineTask): DeadlineRow {
  return {
    key: notebook.id + '/' + task.id,
    title: task.text,
    notebookTitle: notebook.title,
    deadlineAt: task.deadlineAt,
    to: notebookPath(notebook.id, task.id),
  }
}

export function DeadlineOverview({ notebooks }: { notebooks: Notebook[] }) {
  const [now, setNow] = useState(Date.now)
  const { label, upcoming, overdue } = useMemo(
    () => getDeadlineGroups(notebooks, now),
    [notebooks, now],
  )

  useEffect(() => {
    const refresh = () => setNow(Date.now())
    const timer = window.setInterval(refresh, 30_000)
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return (
    <section aria-labelledby="deadline-heading" className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="deadline-heading" className="text-2xl font-bold tracking-tight">
          Дедлайны
        </h2>
        <p className="text-sm text-stone-600">{label}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <DeadlineList overdue rows={overdue.map(toDeadlineRow)} />
        <DeadlineList rows={upcoming.map(toDeadlineRow)} />
      </div>
    </section>
  )
}
