import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { notebookPath } from '@/shared/lib'
import { Button } from '@/shared/ui'
import { NotebookEditor } from './NotebookEditor'

export function NewNotebookButton({ first = false }: { first?: boolean }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <>
      <Button
        size={first ? 'lg' : 'md'}
        onClick={() => setOpen(true)}
        aria-label={first ? undefined : 'Новый блокнот'}
        className={first ? undefined : 'max-sm:size-10 max-sm:px-0'}
      >
        <Plus size={18} aria-hidden />
        <span className={first ? undefined : 'max-sm:sr-only'}>
          {first ? 'Создать блокнот' : 'Новый блокнот'}
        </span>
      </Button>
      {open && (
        <NotebookEditor
          onClose={() => setOpen(false)}
          onCreated={(id) => navigate(notebookPath(id), { state: { focusTask: true } })}
        />
      )}
    </>
  )
}
