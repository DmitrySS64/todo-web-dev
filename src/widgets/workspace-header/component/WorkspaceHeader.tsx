import { Settings2 } from 'lucide-react'
import { useState } from 'react'
import { useMatch, useSearchParams } from 'react-router-dom'
import { NewNotebookButton } from '@/features/notebook-editor'
import { PreferencesDialog } from '@/features/preferences'
import { clearSearchQuery, setSearchQuery, useSearchQuery } from '@/features/search'
import { Button, SearchField, WorkspaceHeader as WorkspaceHeaderView } from '@/shared/ui'

export function WorkspaceHeader() {
  const [settingsOpen, setSettingsOpen] = useState(false)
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
    <>
      <WorkspaceHeaderView
        onGoHome={() => clearSearchQuery()}
        search={
          <SearchField
            label={notebookId ? 'Поиск по делам блокнота' : 'Поиск по блокнотам и делам'}
            placeholder={notebookId ? 'Поиск дел в этом блокноте' : 'Найти дело или блокнот'}
            value={query}
            onChange={setQuery}
          />
        }
        actions={
          <>
            <Button
              size="icon"
              variant="secondary"
              aria-label="Настройки оформления"
              title="Настройки оформления"
              onClick={() => setSettingsOpen(true)}
            >
              <Settings2 size={18} aria-hidden />
            </Button>
            <NewNotebookButton />
          </>
        }
      />
      {settingsOpen && <PreferencesDialog onClose={() => setSettingsOpen(false)} />}
    </>
  )
}
