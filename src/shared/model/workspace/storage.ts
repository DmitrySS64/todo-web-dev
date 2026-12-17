import { emptyWorkspace, workspaceSchema, type Workspace } from './schema'

export const workspaceStorageKey = 'todo-web-dev.workspace.v1'

export type StorageStatus = 'ready' | 'unreadable' | 'unsaved'

export function readWorkspace(): { workspace: Workspace; storageStatus: StorageStatus } {
  try {
    const raw = localStorage.getItem(workspaceStorageKey)
    const workspace = raw === null ? emptyWorkspace : workspaceSchema.parse(JSON.parse(raw))
    return { workspace, storageStatus: 'ready' }
  } catch {
    return { workspace: emptyWorkspace, storageStatus: 'unreadable' }
  }
}

export function saveWorkspace(workspace: Workspace): StorageStatus {
  try {
    localStorage.setItem(workspaceStorageKey, JSON.stringify(workspace))
    return 'ready'
  } catch {
    return 'unsaved'
  }
}
