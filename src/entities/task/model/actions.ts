import { updateNotebookById } from '@/entities/notebook/@x/task'
import { createIdentity } from '@/shared/lib'
import type { Task } from '@/shared/model/workspace'
import type { TaskFormValues } from './formSchema'

function updateTasks(notebookId: string, update: (tasks: Task[]) => Task[]) {
  updateNotebookById(notebookId, (notebook) => {
    const tasks = update(notebook.tasks)
    return tasks.length === notebook.tasks.length &&
      tasks.every((task, i) => task === notebook.tasks[i])
      ? notebook
      : { ...notebook, tasks }
  })
}

function updateTaskById(notebookId: string, taskId: string, update: (task: Task) => Task) {
  updateTasks(notebookId, (tasks) =>
    tasks.map((task) => (task.id === taskId ? update(task) : task)),
  )
}

function taskDetails({ text, priority, deadline }: TaskFormValues) {
  return { text, priority, deadlineAt: deadline ? new Date(deadline).getTime() : undefined }
}

export function createTask(notebookId: string, values: TaskFormValues) {
  const task: Task = { ...createIdentity(), ...taskDetails(values), completed: false }
  updateTasks(notebookId, (tasks) => [task, ...tasks])
}

export function editTask(notebookId: string, taskId: string, values: TaskFormValues) {
  const details = taskDetails(values)
  updateTaskById(notebookId, taskId, (task) =>
    task.text === details.text &&
    task.priority === details.priority &&
    task.deadlineAt === details.deadlineAt
      ? task
      : { ...task, ...details },
  )
}

export function setTaskCompleted(notebookId: string, taskId: string, completed: boolean) {
  updateTaskById(notebookId, taskId, (task) =>
    task.completed === completed ? task : { ...task, completed },
  )
}

export function deleteTask(notebookId: string, taskId: string) {
  updateTasks(notebookId, (tasks) => tasks.filter((task) => task.id !== taskId))
}

export function clearCompletedTasks(notebookId: string) {
  updateTasks(notebookId, (tasks) => tasks.filter((task) => !task.completed))
}
