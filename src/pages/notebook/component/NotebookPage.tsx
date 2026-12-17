import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { useLocation, useParams, useSearchParams } from 'react-router-dom'
import { clearSearchQuery, useSearchQuery } from '@/features/search'
import { useWorkspace } from '@/shared/model/workspace'
import { LinkButton } from '@/shared/routing'
import { NotebookDetail } from '@/widgets/notebook-detail'

export function NotebookPage() {
  const { notebookId } = useParams()
  const { state } = useLocation()
  const [params] = useSearchParams()
  const query = useSearchQuery(notebookId).trim()
  const workspaceQuery = useSearchQuery().trim()
  const fromSearch = params.get('from') === 'search' && Boolean(workspaceQuery)
  const notebook = useWorkspace((workspace) =>
    workspace.notebooks.find((item) => item.id === notebookId),
  )

  useEffect(() => {
    if (notebookId) return () => clearSearchQuery(notebookId)
  }, [notebookId])

  if (notebook) {
    return (
      <NotebookDetail
        key={notebook.id}
        notebook={notebook}
        autoFocusTask={state?.focusTask === true}
        query={query}
        highlightedId={params.get('task')}
        fromSearch={fromSearch}
      />
    )
  }

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
      <h1 className="text-xl font-bold">Блокнот не найден</h1>
      <LinkButton to="/" variant="secondary" onClick={() => clearSearchQuery()}>
        <ArrowLeft size={17} aria-hidden /> К блокнотам
      </LinkButton>
    </section>
  )
}
