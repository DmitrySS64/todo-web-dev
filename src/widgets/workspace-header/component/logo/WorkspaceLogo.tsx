import { ListTodo } from 'lucide-react'
import { Link } from 'react-router-dom'

export function WorkspaceLogo({ onClick }: { onClick: () => void }) {
  return (
    <Link
      to="/"
      onClick={(event) => {
        if (!event.metaKey && !event.altKey && !event.ctrlKey && !event.shiftKey) onClick()
      }}
      className="inline-flex min-w-0 items-center gap-2.5 justify-self-start rounded-lg text-base font-bold tracking-tight text-slate-900"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-700 text-white">
        <ListTodo size={22} aria-hidden />
      </span>
      <span>Список дел</span>
    </Link>
  )
}
