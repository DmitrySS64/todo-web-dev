import { Store, useStore } from '@tanstack/react-store'

type SearchState = {
  workspace: string
  notebook: { id: string; query: string } | null
}

const store = new Store<SearchState>({ workspace: '', notebook: null })

export function useSearchQuery(notebookId?: string) {
  return useStore(store, (state) => {
    if (!notebookId) return state.workspace
    return state.notebook?.id === notebookId ? state.notebook.query : ''
  })
}

export function setSearchQuery(query: string, notebookId?: string) {
  store.setState((state) =>
    notebookId ? { ...state, notebook: { id: notebookId, query } } : { ...state, workspace: query },
  )
}

export function clearSearchQuery(notebookId?: string) {
  store.setState((state) => {
    if (!notebookId) return { ...state, workspace: '' }
    return state.notebook?.id === notebookId ? { ...state, notebook: null } : state
  })
}
