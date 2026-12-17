import { updateWorkspace, type NotebookSortMode, type SortMode } from '@/shared/model/workspace'

export function setSortMode(sortMode: SortMode) {
  updateWorkspace((workspace) => ({ ...workspace, sortMode }))
}

export function setNotebookSortMode(notebookSortMode: NotebookSortMode) {
  updateWorkspace((workspace) => ({ ...workspace, notebookSortMode }))
}
