import { CircleCheck, SearchX } from 'lucide-react'
import { useMemo, useState } from 'react'
import { NotebookCard } from '@/entities/notebook'
import { setTaskCompleted, TaskSearchCard } from '@/entities/task'
import { searchWorkspace, type LocatedTask } from '@/features/search'
import { notebookPath } from '@/shared/lib'
import { priorityLabels, type Notebook } from '@/shared/model/workspace'
import { Button, EmptyState } from '@/shared/ui'

type Props = { notebooks: Notebook[]; query: string; onClearSearch: () => void }

export function WorkspaceSearchResults({ notebooks, query, onClearSearch }: Props) {
  const [lastCompleted, setLastCompleted] = useState<{ notebookId: string; taskId: string }>()
  const results = useMemo(() => searchWorkspace(notebooks, query), [notebooks, query])
  const totalTasks = results.active.length + results.completed.length
  const canUndo =
    lastCompleted &&
    results.completed.some(
      ({ notebook, task }) =>
        notebook.id === lastCompleted.notebookId && task.id === lastCompleted.taskId,
    )
  const groups = [
    { id: 'matching-active', title: 'Активные дела', tasks: results.active },
    { id: 'matching-completed', title: 'Завершённые дела', tasks: results.completed },
  ]

  function complete({ notebook, task }: LocatedTask) {
    setTaskCompleted(notebook.id, task.id, true)
    setLastCompleted({ notebookId: notebook.id, taskId: task.id })
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Результаты поиска</h1>
        {Boolean(results.notebooks.length || totalTasks) && (
          <p aria-live="polite" className="text-sm text-stone-600">
            Блокноты: {results.notebooks.length} · Дела: {totalTasks}
          </p>
        )}
      </header>
      {canUndo && lastCompleted && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-2 text-sm text-emerald-900">
          <div className="flex items-center gap-2 px-2" role="status">
            <CircleCheck size={18} aria-hidden /> Дело отмечено выполненным
          </div>
          <Button
            variant="secondary"
            onClick={() => {
              setTaskCompleted(lastCompleted.notebookId, lastCompleted.taskId, false)
              setLastCompleted(undefined)
            }}
          >
            Отменить
          </Button>
        </div>
      )}
      {!results.notebooks.length && !totalTasks && (
        <EmptyState icon={<SearchX size={25} aria-hidden />} message="Ничего не найдено">
          <Button variant="secondary" onClick={onClearSearch}>
            Очистить запрос
          </Button>
        </EmptyState>
      )}
      {results.notebooks.length > 0 && (
        <section aria-labelledby="matching-notebooks" className="space-y-3">
          <h2 id="matching-notebooks" className="text-xl font-bold">
            Блокноты · {results.notebooks.length}
          </h2>
          <ul className="space-y-3">
            {results.notebooks.map((notebook) => (
              <li key={notebook.id}>
                <NotebookCard
                  compact
                  to={notebookPath(notebook.id, undefined, true)}
                  notebook={notebook}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
      {groups
        .filter(({ tasks }) => tasks.length > 0)
        .map(({ id, title, tasks }) => (
          <section key={id} aria-labelledby={id} className="space-y-3">
            <h2 id={id} className="text-xl font-bold">
              {title} · {tasks.length}
            </h2>
            <ul className="space-y-3">
              {tasks.map(({ notebook, task }) => (
                <li key={notebook.id + '/' + task.id}>
                  <TaskSearchCard
                    notebookTitle={notebook.title}
                    text={task.text}
                    createdAt={task.createdAt}
                    deadlineAt={task.deadlineAt}
                    completed={task.completed}
                    priorityLabel={priorityLabels[task.priority]}
                    to={notebookPath(notebook.id, task.id, true)}
                    onComplete={task.completed ? undefined : () => complete({ notebook, task })}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
    </div>
  )
}
