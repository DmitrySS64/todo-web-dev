import { memo, useState } from 'react'
import { deleteTask, editTask, setTaskCompleted, TaskCard, type Task } from '@/entities/task'
import { TaskForm } from '@/features/task-editor'
import { taskAnchorId } from '@/shared/lib'
import { priorityLabels } from '@/shared/model/workspace'
import { ConfirmDialog, Modal } from '@/shared/ui'

type Props = { notebookId: string; task: Task; highlighted: boolean }

export const TaskRow = memo(function TaskRow({ notebookId, task, highlighted }: Props) {
  const [dialog, setDialog] = useState<'edit' | 'delete' | null>(null)

  return (
    <li>
      <TaskCard
        anchorId={taskAnchorId(task.id)}
        highlighted={highlighted}
        text={task.text}
        createdAt={task.createdAt}
        deadlineAt={task.deadlineAt}
        completed={task.completed}
        priority={task.priority}
        priorityLabel={priorityLabels[task.priority]}
        onComplete={(completed) => setTaskCompleted(notebookId, task.id, completed)}
        onEdit={() => setDialog('edit')}
        onDelete={() => setDialog('delete')}
      />
      {dialog === 'edit' && (
        <Modal title="Редактировать дело" onClose={() => setDialog(null)}>
          <TaskForm
            task={task}
            onCancel={() => setDialog(null)}
            onSave={(values) => {
              editTask(notebookId, task.id, values)
              setDialog(null)
            }}
          />
        </Modal>
      )}
      {dialog === 'delete' && (
        <ConfirmDialog
          title="Удалить дело?"
          description={'Дело «' + task.text + '» будет удалено из блокнота.'}
          onClose={() => setDialog(null)}
          onConfirm={() => deleteTask(notebookId, task.id)}
        />
      )}
    </li>
  )
})
