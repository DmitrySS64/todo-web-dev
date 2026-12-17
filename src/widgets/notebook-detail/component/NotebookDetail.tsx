import { ArrowDownWideNarrow, ArrowLeft, ListChecks, Pencil, Search, Trash2 } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { deleteNotebook, type Notebook } from '@/entities/notebook'
import { clearCompletedTasks } from '@/entities/task'
import { NotebookEditor } from '@/features/notebook-editor'
import { clearSearchQuery, searchTasks } from '@/features/search'
import { setSortMode, sortTasks } from '@/features/sort-items'
import { TaskForm } from '@/features/task-editor'
import { taskAnchorId } from '@/shared/lib'
import { LinkButton } from '@/shared/routing'
import { priorityLabels, useWorkspace, type SortMode } from '@/shared/model/workspace'
import { Button, ConfirmDialog, DateStamp, EmptyState, PriorityLabel, Select } from '@/shared/ui'
import { TaskRow } from './TaskRow'

const sortOptions: { value: SortMode; label: string }[] = [
  { value: 'newest', label: 'Сначала новые' },
  { value: 'oldest', label: 'Сначала старые' },
  { value: 'priority', label: 'По приоритету' },
  { value: 'name', label: 'По названию' },
]

type Props = {
  notebook: Notebook
  autoFocusTask: boolean
  query: string
  highlightedId: string | null
  fromSearch: boolean
}

export function NotebookDetail({
  notebook,
  autoFocusTask,
  query,
  highlightedId,
  fromSearch,
}: Props) {
  const [dialog, setDialog] = useState<'edit' | 'delete' | 'clear' | null>(null)
  const sortMode = useWorkspace((workspace) => workspace.sortMode)
  const navigate = useNavigate()
  const { tasks: allTasks } = notebook
  const { active, completed, hasCompleted } = useMemo(() => {
    const tasks = sortTasks(searchTasks(allTasks, query), sortMode)
    return {
      active: tasks.filter((task) => !task.completed),
      completed: tasks.filter((task) => task.completed),
      hasCompleted: allTasks.some((task) => task.completed),
    }
  }, [allTasks, query, sortMode])
  const closeDialog = () => setDialog(null)

  useEffect(() => {
    if (!highlightedId) return
    const target = document.getElementById(taskAnchorId(highlightedId))
    if (!target) return

    target.focus({ preventScroll: true })
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'instant' : 'smooth' })
  }, [highlightedId, notebook.id])

  return (
    <div className="space-y-6">
      <header className="space-y-4">
        <LinkButton
          to="/"
          variant="secondary"
          onClick={fromSearch ? undefined : () => clearSearchQuery()}
        >
          <ArrowLeft size={17} aria-hidden /> {fromSearch ? 'К результатам поиска' : 'Все блокноты'}
        </LinkButton>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h1 className="wrap-anywhere text-3xl font-bold tracking-tight sm:text-4xl">
                {notebook.title}
              </h1>
              <PriorityLabel priority={notebook.priority}>
                {priorityLabels[notebook.priority]} приоритет
              </PriorityLabel>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <DateStamp timestamp={notebook.updatedAt} label="Изменён" />
              <DateStamp timestamp={notebook.createdAt} label="Создан" />
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              size="icon"
              variant="secondary"
              title="Редактировать блокнот"
              aria-label="Редактировать блокнот"
              onClick={() => setDialog('edit')}
            >
              <Pencil size={17} aria-hidden />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              title="Удалить блокнот"
              aria-label="Удалить блокнот"
              onClick={() => setDialog('delete')}
            >
              <Trash2 size={17} aria-hidden />
            </Button>
          </div>
        </div>
      </header>
      <div className="rounded-2xl border border-slate-200 bg-white p-3">
        <TaskForm notebookId={notebook.id} autoFocus={autoFocusTask && !highlightedId} />
      </div>
      {query && (
        <p
          role="status"
          className="flex items-start gap-2 rounded-xl bg-blue-50 p-3 text-sm text-blue-900"
        >
          <Search size={16} className="mt-0.5 shrink-0" aria-hidden />
          <span className="wrap-anywhere">
            Поиск в блокноте «{notebook.title}» · запрос «{query}»
          </span>
        </p>
      )}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
        <section className="min-w-0 space-y-2.5" aria-labelledby="active-tasks">
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-2">
            <h2 id="active-tasks" className="text-xl font-bold">
              Активные · {active.length}
            </h2>
            {notebook.tasks.length > 0 && (
              <div className="relative min-w-0 max-w-full">
                <ArrowDownWideNarrow
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-700"
                  aria-hidden
                />
                <Select
                  aria-label="Сортировка дел"
                  appearance="control"
                  className="pl-9"
                  value={sortMode}
                  onChange={(event) => {
                    const option = sortOptions.find(({ value }) => value === event.target.value)
                    if (option) setSortMode(option.value)
                  }}
                >
                  {sortOptions.map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </Select>
              </div>
            )}
          </div>
          {active.length ? (
            <ul className="space-y-2" aria-label="Активные дела">
              {active.map((task) => (
                <TaskRow
                  key={task.id}
                  notebookId={notebook.id}
                  task={task}
                  highlighted={highlightedId === task.id}
                />
              ))}
            </ul>
          ) : (
            <EmptyState
              dashed
              icon={<ListChecks size={22} aria-hidden />}
              message={query ? 'Нет активных дел по запросу' : 'Активных дел пока нет'}
            />
          )}
        </section>
        <section className="min-w-0 space-y-2.5" aria-labelledby="completed-tasks">
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-2">
            <h2 id="completed-tasks" className="text-xl font-bold">
              Завершённые · {completed.length}
            </h2>
            <Button variant="secondary" disabled={!hasCompleted} onClick={() => setDialog('clear')}>
              <Trash2 size={16} aria-hidden /> Очистить
            </Button>
          </div>
          {completed.length ? (
            <ul className="space-y-2" aria-label="Завершённые дела">
              {completed.map((task) => (
                <TaskRow
                  key={task.id}
                  notebookId={notebook.id}
                  task={task}
                  highlighted={highlightedId === task.id}
                />
              ))}
            </ul>
          ) : (
            <EmptyState
              dashed
              icon={<ListChecks size={22} aria-hidden />}
              message={
                query && hasCompleted
                  ? 'Нет завершённых дел по запросу'
                  : 'Завершённых дел пока нет'
              }
            />
          )}
        </section>
      </div>
      {dialog === 'edit' && <NotebookEditor notebook={notebook} onClose={closeDialog} />}
      {dialog === 'delete' && (
        <ConfirmDialog
          title="Удалить блокнот?"
          description={'Блокнот «' + notebook.title + '» и все его дела будут удалены.'}
          onClose={closeDialog}
          onConfirm={() => {
            deleteNotebook(notebook.id)
            if (!fromSearch) clearSearchQuery()
            navigate('/', { replace: true })
          }}
        />
      )}
      {dialog === 'clear' && (
        <ConfirmDialog
          title="Очистить завершённые дела?"
          description={'Из блокнота «' + notebook.title + '» будут удалены все завершённые дела.'}
          confirmLabel="Очистить"
          onClose={closeDialog}
          onConfirm={() => {
            clearCompletedTasks(notebook.id)
            closeDialog()
          }}
        />
      )}
    </div>
  )
}
