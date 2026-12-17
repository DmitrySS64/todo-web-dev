import { ArrowDownWideNarrow, NotebookPen } from 'lucide-react'
import { useMemo } from 'react'
import { NotebookCard } from '@/entities/notebook'
import { NewNotebookButton } from '@/features/notebook-editor'
import { clearSearchQuery, useSearchQuery } from '@/features/search'
import { setNotebookSortMode, sortNotebooks } from '@/features/sort-items'
import { notebookPath } from '@/shared/lib'
import { useWorkspace, type NotebookSortMode } from '@/shared/model/workspace'
import { EmptyState, Select } from '@/shared/ui'
import { DeadlineOverview } from '@/widgets/deadline-overview'
import { WorkspaceSearchResults } from '@/widgets/workspace-search-results'

const notebookSortOptions: { value: NotebookSortMode; label: string }[] = [
  { value: 'updated', label: 'По последнему изменению' },
  { value: 'name', label: 'По названию' },
]

export function NotebooksPage() {
  const notebooks = useWorkspace((workspace) => workspace.notebooks)
  const mode = useWorkspace((workspace) => workspace.notebookSortMode)
  const query = useSearchQuery().trim()
  const ordered = useMemo(() => sortNotebooks(notebooks, mode), [notebooks, mode])

  if (query) {
    return (
      <WorkspaceSearchResults
        notebooks={ordered}
        query={query}
        onClearSearch={() => clearSearchQuery()}
      />
    )
  }

  return (
    <div className="space-y-6">
      <DeadlineOverview notebooks={notebooks} />
      <section aria-labelledby="notebooks-heading" className="space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h1 id="notebooks-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Блокноты
            </h1>
            {notebooks.length > 0 && (
              <p className="text-sm text-stone-600">Всего: {notebooks.length}</p>
            )}
          </div>
          {notebooks.length > 0 && (
            <div className="relative min-w-0 max-w-full">
              <ArrowDownWideNarrow
                size={16}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-700"
                aria-hidden
              />
              <Select
                aria-label="Сортировка блокнотов"
                appearance="control"
                className="pl-9"
                value={mode}
                onChange={(event) => {
                  const option = notebookSortOptions.find(
                    ({ value }) => value === event.target.value,
                  )
                  if (option) setNotebookSortMode(option.value)
                }}
              >
                {notebookSortOptions.map(({ value, label }) => (
                  <option value={value} key={value}>
                    {label}
                  </option>
                ))}
              </Select>
            </div>
          )}
        </header>
        {ordered.length ? (
          <ul aria-label="Список блокнотов" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ordered.map((notebook) => (
              <li key={notebook.id}>
                <NotebookCard to={notebookPath(notebook.id)} notebook={notebook} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            message="Собирайте дела по темам и отмечайте выполненное."
            icon={<NotebookPen size={26} className="text-blue-800" aria-hidden />}
            dashed
          >
            <h2 className="text-xl font-bold">Создайте первый блокнот</h2>
            <NewNotebookButton first />
          </EmptyState>
        )}
      </section>
    </div>
  )
}
