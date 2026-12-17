import { Store, useStore } from '@tanstack/react-store'
import type { Workspace } from './schema'
import { readChangedWorkspace, readWorkspace, saveWorkspace } from './storage'
import { createDemoNotebooks } from './demoData'

export const store = new Store(readWorkspace())

export function useWorkspace<T>(select: (workspace: Workspace) => T) {
  return useStore(store, (state) => select(state.workspace))
}

export function useStorageStatus() {
  return useStore(store, (state) => state.storageStatus)
}

export function refreshWorkspaceFromStorage() {
  store.setState((current) => {
    if (current.storageStatus === 'unsaved') return current
    const latest = readChangedWorkspace()
    if (!latest) return current
    return latest.storageStatus === 'ready'
      ? latest
      : { ...current, storageStatus: latest.storageStatus }
  })
}

export function updateWorkspace(update: (workspace: Workspace) => Workspace) {
  store.setState((current) => {
    // The storage event from another tab may still be queued when this action starts.
    const latest = current.storageStatus === 'ready' ? readChangedWorkspace() : undefined
    const base = latest?.storageStatus === 'ready' ? latest.workspace : current.workspace
    const status = latest?.storageStatus ?? current.storageStatus
    const workspace = update(base)
    if (workspace === base && status !== 'unsaved') {
      return workspace === current.workspace && status === current.storageStatus
        ? current
        : { workspace, storageStatus: status }
    }
    const storageStatus = status === 'unreadable' ? 'unreadable' : saveWorkspace(workspace)
    return { workspace, storageStatus }
  })
}

export function seedDemoWorkspace() {
  updateWorkspace((workspace) => ({
    ...workspace,
    notebooks: createDemoNotebooks(),
  }))
}
