import { useEffect, type PropsWithChildren } from 'react'
import { refreshWorkspaceFromStorage, workspaceStorageKey } from '@/shared/model/workspace'

export function StorageSyncProvider({ children }: PropsWithChildren) {
  useEffect(() => {
    let storage: Storage
    try {
      storage = window.localStorage
    } catch {
      return
    }

    function onStorage(event: StorageEvent) {
      if (
        event.storageArea === storage &&
        (event.key === workspaceStorageKey || event.key === null)
      ) {
        refreshWorkspaceFromStorage()
      }
    }

    window.addEventListener('storage', onStorage)
    refreshWorkspaceFromStorage()
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return children
}
