import type { ReactNode } from 'react'
import { WorkspaceLogo } from '../workspace-logo'

type Props = { search: ReactNode; actions: ReactNode; onGoHome: () => void }

export function WorkspaceHeader({ search, actions, onGoHome }: Props) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto grid min-h-18 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-3 lg:grid-cols-[1fr_minmax(0,32.5rem)_1fr]">
        <WorkspaceLogo onClick={onGoHome} />
        <div className="col-span-2 row-start-2 min-w-0 lg:col-span-1 lg:col-start-2 lg:row-start-1">
          {search}
        </div>
        <div className="col-start-2 row-start-1 flex items-center justify-self-end gap-2 lg:col-start-3">
          {actions}
        </div>
      </div>
    </header>
  )
}
