import type { Notebook, Task } from '@/shared/model/workspace'

export type LocatedTask = { notebook: Notebook; task: Task }

const normalize = (value: string) => value.trim().toLocaleLowerCase('ru')

export function searchTasks(tasks: Task[], search: string) {
  const query = normalize(search)
  return query ? tasks.filter((task) => normalize(task.text).includes(query)) : tasks
}

export function searchWorkspace(notebooks: Notebook[], search: string) {
  const query = normalize(search)
  const active: LocatedTask[] = []
  const completed: LocatedTask[] = []
  const matches = notebooks.filter((notebook) => normalize(notebook.title).includes(query))

  for (const notebook of notebooks) {
    for (const task of searchTasks(notebook.tasks, query)) {
      const group = task.completed ? completed : active
      group.push({ notebook, task })
    }
  }
  return { notebooks: matches, active, completed }
}
