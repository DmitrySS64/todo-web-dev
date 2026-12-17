import { priorityLabels, type Notebook } from '@/shared/model/workspace'

export function notebookCardProps(notebook: Notebook) {
  const completed = notebook.tasks.filter((task) => task.completed).length
  return {
    title: notebook.title,
    updatedAt: notebook.updatedAt,
    priority: notebook.priority,
    priorityLabel: priorityLabels[notebook.priority],
    completed,
    active: notebook.tasks.length - completed,
  }
}
