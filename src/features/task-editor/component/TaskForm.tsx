import { zodResolver } from '@hookform/resolvers/zod'
import { Plus } from 'lucide-react'
import { useId } from 'react'
import { useForm } from 'react-hook-form'
import {
  createTask,
  taskFormSchema,
  taskTextLimit,
  type Task,
  type TaskFormValues,
} from '@/entities/task'
import { toLocalDateTime } from '@/shared/lib'
import { priorities, priorityLabels } from '@/shared/model/workspace'
import { Button, Field, Input, PriorityField } from '@/shared/ui'

type Props =
  | { notebookId: string; autoFocus?: boolean; task?: never }
  | { task: Task; onSave: (values: TaskFormValues) => void; onCancel: () => void }

const priorityOptions = priorities.map((value) => ({ value, label: priorityLabels[value] }))

export function TaskForm(props: Props) {
  const textId = useId()
  const priorityId = useId()
  const deadlineId = useId()
  const { task } = props
  const {
    register,
    handleSubmit,
    resetField,
    setFocus,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      text: task?.text ?? '',
      priority: task?.priority ?? 'medium',
      deadline: task?.deadlineAt === undefined ? '' : toLocalDateTime(task.deadlineAt),
    },
  })

  function save(values: TaskFormValues) {
    if (props.task) {
      props.onSave(values)
      return
    }

    createTask(props.notebookId, values)
    resetField('text')
    resetField('deadline')
    setFocus('text')
  }

  return (
    <form
      className={
        task
          ? 'space-y-4'
          : 'grid gap-2 sm:grid-cols-2 md:grid-cols-[minmax(0,1fr)_auto_auto_auto] md:items-end'
      }
      onSubmit={handleSubmit(save)}
      noValidate
    >
      <div className={task ? undefined : 'sm:col-span-2 md:col-span-1'}>
        <Field id={textId} label={task ? 'Текст дела' : 'Новое дело'} error={errors.text?.message}>
          <Input
            id={textId}
            placeholder="Что нужно сделать?"
            maxLength={taskTextLimit}
            aria-invalid={Boolean(errors.text)}
            aria-describedby={errors.text ? textId + '-error' : undefined}
            autoFocus={'autoFocus' in props && props.autoFocus}
            data-initial-focus={task ? '' : undefined}
            {...register('text')}
          />
        </Field>
      </div>
      <PriorityField id={priorityId} options={priorityOptions} {...register('priority')} />
      <Field id={deadlineId} label="Дедлайн (необязательно)" error={errors.deadline?.message}>
        <Input
          id={deadlineId}
          type="datetime-local"
          aria-invalid={Boolean(errors.deadline)}
          aria-describedby={errors.deadline ? deadlineId + '-error' : undefined}
          {...register('deadline')}
        />
      </Field>
      {props.task ? (
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="secondary" onClick={props.onCancel}>
            Отмена
          </Button>
          <Button type="submit">Сохранить</Button>
        </div>
      ) : (
        <Button type="submit" className="sm:col-span-2 md:col-span-1">
          <Plus size={17} aria-hidden /> Добавить дело
        </Button>
      )}
    </form>
  )
}
