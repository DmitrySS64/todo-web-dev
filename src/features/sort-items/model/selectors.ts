import {
  priorityRank,
  type Notebook,
  type NotebookSortMode,
  type SortMode,
  type Task,
} from '@/shared/model/workspace'

const collator = new Intl.Collator('ru', { sensitivity: 'base', numeric: true })

export function sortNotebooks(notebooks: Notebook[], mode: NotebookSortMode) {
  const byUpdate = (a: Notebook, b: Notebook) =>
    b.updatedAt - a.updatedAt || b.createdAt - a.createdAt
  return [...notebooks].sort(
    mode === 'name' ? (a, b) => collator.compare(a.title, b.title) || byUpdate(a, b) : byUpdate,
  )
}

const newestFirst = (a: Task, b: Task) => b.createdAt - a.createdAt
const compare: Record<SortMode, (a: Task, b: Task) => number> = {
  newest: newestFirst,
  oldest: (a, b) => a.createdAt - b.createdAt,
  priority: (a, b) => priorityRank[b.priority] - priorityRank[a.priority] || newestFirst(a, b),
  name: (a, b) => collator.compare(a.text, b.text) || newestFirst(a, b),
}

export function sortTasks(tasks: Task[], mode: SortMode) {
  const ordered = [...tasks]
  if (mode === 'oldest') ordered.reverse()
  return ordered.sort(compare[mode])
}
