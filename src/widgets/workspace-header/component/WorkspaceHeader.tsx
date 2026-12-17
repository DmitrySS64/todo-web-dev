import { useMatch, useSearchParams } from 'react-router-dom'
import { clearSearchQuery, setSearchQuery, useSearchQuery } from '@/features/search'
import { SearchField } from '@/shared/ui'
import { WorkspaceHeaderActions } from './actions'
import { WorkspaceLogo } from './logo'

export function WorkspaceHeader() {
  const [params, setParams] = useSearchParams()
  const notebookId = useMatch('/notebooks/:notebookId')?.params.notebookId
  const query = useSearchQuery(notebookId)

  function setQuery(value: string) {
    setSearchQuery(value, notebookId)
    if (!params.has('task')) return

    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        next.delete('task')
        return next
      },
      { replace: true },
    )
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto grid min-h-18 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-3 lg:grid-cols-[1fr_minmax(0,32.5rem)_1fr]">
        <WorkspaceLogo onClick={() => clearSearchQuery()} />
        <div className="col-span-2 row-start-2 min-w-0 lg:col-span-1 lg:col-start-2 lg:row-start-1">
          <SearchField
            label={notebookId ? 'Поиск по делам блокнота' : 'Поиск по блокнотам и делам'}
            placeholder={notebookId ? 'Поиск дел в этом блокноте' : 'Найти дело или блокнот'}
            value={query}
            onChange={setQuery}
          />
        </div>
        <WorkspaceHeaderActions />
      </div>
    </header>
  )
}
