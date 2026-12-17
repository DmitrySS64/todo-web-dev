import { useId } from 'react'
import {
  defaultPreferences,
  fontLabels,
  fontOptions,
  maxFontSize,
  minFontSize,
  useWorkspace,
  type Preferences,
} from '@/shared/model/workspace'
import { Button, Field, Modal, Select } from '@/shared/ui'
import { updatePreferences } from '../model/actions'

export function PreferencesDialog({ onClose }: { onClose: () => void }) {
  const preferences = useWorkspace((workspace) => workspace.preferences)
  const fontId = useId()
  const sizeId = useId()

  return (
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
        <div className="flex flex-wrap justify-between gap-2">
          <Button variant="ghost" onClick={() => updatePreferences(defaultPreferences)}>
            Сбросить
          </Button>
          <Button onClick={onClose}>Готово</Button>
        </div>
      </div>
    </Modal>
  )
}
