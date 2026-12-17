import { emptyWorkspace, workspaceSchema, type Workspace } from './schema'

export const workspaceStorageKey = 'todo-web-dev.workspace.v1'

export type StorageStatus = 'ready' | 'unreadable' | 'unsaved'

type Snapshot = { workspace: Workspace; storageStatus: StorageStatus }

const unreadable: Snapshot = { workspace: emptyWorkspace, storageStatus: 'unreadable' }
let cached: { raw: string | null; snapshot: Snapshot } | undefined

export function readChangedWorkspace(): Snapshot | undefined {
  let raw: string | null
  try {
    raw = localStorage.getItem(workspaceStorageKey)
  } catch {
    cached = undefined
    return unreadable
  }
  if (cached?.raw === raw) return

  let snapshot: Snapshot
  try {
    const workspace = raw === null ? emptyWorkspace : workspaceSchema.parse(JSON.parse(raw))
    snapshot = { workspace, storageStatus: 'ready' }
  } catch {
    snapshot = unreadable
  }
  cached = { raw, snapshot }
  return snapshot
}

export function readWorkspace(): Snapshot {
  return readChangedWorkspace() ?? cached?.snapshot ?? unreadable
}

export function saveWorkspace(workspace: Workspace): StorageStatus {
  try {
    const raw = JSON.stringify(workspace)
    localStorage.setItem(workspaceStorageKey, raw)
    cached = { raw, snapshot: { workspace, storageStatus: 'ready' } }
    return 'ready'
  } catch {
    return 'unsaved'
  }
}
