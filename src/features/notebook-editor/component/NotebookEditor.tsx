import { zodResolver } from '@hookform/resolvers/zod'
import { useId } from 'react'
import { useForm } from 'react-hook-form'
import {
  createNotebook,
  editNotebook,
  notebookFormSchema,
  notebookTitleLimit,
  type Notebook,
  type NotebookFormValues,
} from '@/entities/notebook'
import { priorities, priorityLabels } from '@/shared/model/workspace'
import { Button, Field, Input, Modal, PriorityChoice } from '@/shared/ui'

type Props = {
  notebook?: Notebook
  onClose: () => void
  onCreated?: (id: string) => void
}

export function NotebookEditor({ notebook, onClose, onCreated }: Props) {
  const titleId = useId()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NotebookFormValues>({
    resolver: zodResolver(notebookFormSchema),
    defaultValues: { title: notebook?.title ?? '', priority: notebook?.priority ?? 'medium' },
  })

  function save(values: NotebookFormValues) {
    if (notebook) {
      editNotebook(notebook.id, values)
      onClose()
      return
    }
    const id = createNotebook(values)
    onClose()
    onCreated?.(id)
  }

  return (
    <Modal title={notebook ? 'Редактировать блокнот' : 'Новый блокнот'} onClose={onClose}>
      <form className="space-y-5" onSubmit={handleSubmit(save)} noValidate>
        <Field id={titleId} label="Название" error={errors.title?.message}>
          <Input
            id={titleId}
            placeholder="Например, Учёба"
            maxLength={notebookTitleLimit}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? titleId + '-error' : undefined}
            data-initial-focus
            {...register('title')}
          />
        </Field>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Приоритет и цвет</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {priorities.map((priority) => (
              <PriorityChoice key={priority} value={priority} {...register('priority')}>
                {priorityLabels[priority]}
              </PriorityChoice>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Отмена
          </Button>
          <Button type="submit">{notebook ? 'Сохранить' : 'Создать блокнот'}</Button>
        </div>
      </form>
    </Modal>
  )
}
