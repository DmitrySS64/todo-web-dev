import { useLayoutEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { useStorageStatus, useWorkspace } from '@/shared/model/workspace'
import { WorkspaceHeader } from '@/widgets/workspace-header'

export function AppLayout() {
  const { font, fontSize } = useWorkspace((workspace) => workspace.preferences)
  const storageStatus = useStorageStatus()

  useLayoutEffect(() => {
    document.documentElement.dataset.font = font
    document.documentElement.style.setProperty('--reading-size', (fontSize / 16) * 100 + '%')
  }, [font, fontSize])

  return (
    <>
      <WorkspaceHeader />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
        {storageStatus !== 'ready' && (
          <p
            role="status"
            className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"
          >
            {storageStatus === 'unreadable'
              ? 'Не удалось прочитать данные браузера. Изменения в этой вкладке сохраняются только до её закрытия или обновления.'
              : 'Не удалось сохранить изменения в браузере. Проверьте доступность локального хранилища.'}
          </p>
        )}
        <Outlet />
      </main>
    </>
  )
}
