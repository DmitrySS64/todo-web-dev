import { createIdentity } from '@/shared/lib'
import { updateWorkspace, type Notebook } from '@/shared/model/workspace'

export type NotebookFormValues = Pick<Notebook, 'title' | 'priority'>

export function updateNotebookById(id: string, update: (notebook: Notebook) => Notebook) {
  updateWorkspace((workspace) => ({
    ...workspace,
    notebooks: workspace.notebooks.map((notebook) => {
      if (notebook.id !== id) return notebook
      const updated = update(notebook)
      return updated === notebook ? notebook : { ...updated, updatedAt: Date.now() }
    }),
  }))
}

export function createNotebook(values: NotebookFormValues) {
  const identity = createIdentity()
  const notebook: Notebook = { ...identity, ...values, updatedAt: identity.createdAt, tasks: [] }
  updateWorkspace((workspace) => ({ ...workspace, notebooks: [notebook, ...workspace.notebooks] }))
  return notebook.id
}

export function editNotebook(id: string, values: NotebookFormValues) {
  updateNotebookById(id, (notebook) =>
    notebook.title === values.title && notebook.priority === values.priority
      ? notebook
      : { ...notebook, ...values },
  )
}

export function deleteNotebook(id: string) {
  updateWorkspace((workspace) => ({
    ...workspace,
    notebooks: workspace.notebooks.filter((notebook) => notebook.id !== id),
  }))
}
