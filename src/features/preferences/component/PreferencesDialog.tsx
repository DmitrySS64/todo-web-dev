import { Database } from 'lucide-react'
import { useId, useState } from 'react'
import {
  defaultPreferences,
  fontLabels,
  fontOptions,
  maxFontSize,
  minFontSize,
  seedDemoWorkspace,
  useWorkspace,
  type Preferences,
} from '@/shared/model/workspace'
import { Button, ConfirmDialog, Field, Modal, Select } from '@/shared/ui'
import { updatePreferences } from '../model/actions'

export function PreferencesDialog({ onClose }: { onClose: () => void }) {
  const preferences = useWorkspace((workspace) => workspace.preferences)
  const hasNotebooks = useWorkspace((workspace) => workspace.notebooks.length > 0)
  const [confirmSeed, setConfirmSeed] = useState(false)
  const fontId = useId()
  const sizeId = useId()

  function handleSeed() {
    seedDemoWorkspace()
    setConfirmSeed(false)
    onClose()
  }

  return (
    <>
      <Modal title="Оформление" onClose={onClose}>
        <div className="space-y-5">
          <Field id={fontId} label="Шрифт">
            <Select
              id={fontId}
              data-initial-focus
              value={preferences.font}
              onChange={(event) =>
                updatePreferences({ font: event.target.value as Preferences['font'] })
              }
            >
              {fontOptions.map((font) => (
                <option key={font} value={font}>
                  {fontLabels[font]}
                </option>
              ))}
            </Select>
          </Field>
          <div>
            <div className="mb-2 flex items-center justify-between gap-2 text-sm">
              <label htmlFor={sizeId} className="font-semibold">
                Размер текста
              </label>
              <output htmlFor={sizeId} className="tabular-nums text-stone-600">
                {preferences.fontSize} px
              </output>
            </div>
            <input
              id={sizeId}
              className="w-full cursor-pointer accent-blue-700"
              type="range"
              min={minFontSize}
              max={maxFontSize}
              step={1}
              value={preferences.fontSize}
              onChange={(event) => updatePreferences({ fontSize: event.target.valueAsNumber })}
            />
          </div>

          <div className="border-t border-slate-200 pt-4">
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => (hasNotebooks ? setConfirmSeed(true) : handleSeed())}
            >
              <Database size={16} aria-hidden /> Заполнить тестовыми данными
            </Button>
          </div>

          <div className="flex flex-wrap justify-between gap-2">
            <Button variant="ghost" onClick={() => updatePreferences(defaultPreferences)}>
              Сбросить
            </Button>
            <Button onClick={onClose}>Готово</Button>
          </div>
        </div>
      </Modal>

      {confirmSeed && (
        <ConfirmDialog
          title="Заполнить тестовыми данными?"
          description="Текущие блокноты и дела будут заменены демонстрационным набором."
          confirmLabel="Заполнить"
          onClose={() => setConfirmSeed(false)}
          onConfirm={handleSeed}
        />
      )}
    </>
  )
}
