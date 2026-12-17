import { getLocalWeek } from '@/shared/lib'
import type { Notebook, Task } from '@/shared/model/workspace'

export type DeadlineTask = { notebook: Notebook; task: Task & { deadlineAt: number } }

export function getDeadlineGroups(notebooks: Notebook[], now: number) {
  const week = getLocalWeek(now)
  const overdue: DeadlineTask[] = []
  const upcoming: DeadlineTask[] = []

  for (const notebook of notebooks) {
    for (const task of notebook.tasks) {
      const { deadlineAt, completed } = task
      if (completed || deadlineAt === undefined || deadlineAt >= week.end) continue
      const entry = { notebook, task: { ...task, deadlineAt } }
      if (deadlineAt < now) overdue.push(entry)
      else upcoming.push(entry)
    }
  }
  const byDeadline = (a: DeadlineTask, b: DeadlineTask) => a.task.deadlineAt - b.task.deadlineAt
  return {
    label: week.label,
    overdue: overdue.sort(byDeadline),
    upcoming: upcoming.sort(byDeadline),
  }
}
