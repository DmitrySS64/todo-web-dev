import { Settings2 } from 'lucide-react'
import { useState } from 'react'
import { NewNotebookButton } from '@/features/notebook-editor'
import { PreferencesDialog } from '@/features/preferences'
import { Button } from '@/shared/ui'

export function WorkspaceHeaderActions() {
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <div className="col-start-2 row-start-1 flex items-center justify-self-end gap-2 lg:col-start-3">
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
      {settingsOpen && <PreferencesDialog onClose={() => setSettingsOpen(false)} />}
    </div>
  )
}
