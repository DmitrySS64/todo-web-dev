import { Search, X } from 'lucide-react'
import { useRef } from 'react'
import { Button } from '../button'
import { Input } from '../field'

type Props = {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
}

export function SearchField({ label, placeholder, value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  function clearSearch() {
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <form
      role="search"
      className="flex min-w-0 items-center gap-2"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="relative min-w-0 flex-1">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-600"
          size={18}
          aria-hidden
        />
        <Input
          ref={inputRef}
          type="search"
          className="pl-10 [&::-webkit-search-cancel-button]:appearance-none"
          aria-label={label}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (value && event.key === 'Escape') {
              event.preventDefault()
              clearSearch()
            }
          }}
        />
      </div>
      {value && (
        <Button size="icon" variant="secondary" aria-label="Очистить запрос" onClick={clearSearch}>
          <X size={17} aria-hidden />
        </Button>
      )}
    </form>
  )
}
