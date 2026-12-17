import { Store, useStore } from '@tanstack/react-store'
import type { Workspace } from './schema'
import { readWorkspace, saveWorkspace } from './storage'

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
    const latest = readWorkspace()
    return latest.storageStatus === 'ready'
      ? latest
      : { ...current, storageStatus: latest.storageStatus }
  })
}

export function updateWorkspace(update: (workspace: Workspace) => Workspace) {
  store.setState((current) => {
    const latest = current.storageStatus === 'ready' ? readWorkspace() : current
    const base = latest.storageStatus === 'ready' ? latest.workspace : current.workspace
    const workspace = update(base)
    const storageStatus =
      latest.storageStatus === 'unreadable' ? 'unreadable' : saveWorkspace(workspace)
    return { workspace, storageStatus }
  })
}
