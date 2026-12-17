import { Button } from '../button'
import { Modal } from '../modal'

type Props = {
  title: string
  description: string
  onClose: () => void
  onConfirm: () => void
  confirmLabel?: string
}

export function ConfirmDialog({
  title,
  description,
  onClose,
  onConfirm,
  confirmLabel = 'Удалить',
}: Props) {
  return (
    <Modal title={title} description={description} onClose={onClose}>
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="secondary" onClick={onClose} data-initial-focus>
          Отмена
        </Button>
        <Button onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </Modal>
  )
}
