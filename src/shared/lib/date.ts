const dateTime = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short' })
const dayAndMonth = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' })

export function formatDateTime(timestamp: number) {
  return dateTime.format(timestamp)
}

export function toLocalDateTime(timestamp: number) {
  const date = new Date(timestamp)
  const pad = (value: number, width = 2) => String(value).padStart(width, '0')
  return (
    pad(date.getFullYear(), 4) +
    '-' +
    pad(date.getMonth() + 1) +
    '-' +
    pad(date.getDate()) +
    'T' +
    pad(date.getHours()) +
    ':' +
    pad(date.getMinutes())
  )
}

export function getLocalWeek(timestamp: number) {
  const start = new Date(timestamp)
  start.setHours(0, 0, 0, 0)
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7))
  const sunday = new Date(start)
  sunday.setDate(start.getDate() + 6)
  const nextMonday = new Date(start)
  nextMonday.setDate(start.getDate() + 7)
  const firstDay =
    start.getMonth() === sunday.getMonth() ? String(start.getDate()) : dayAndMonth.format(start)

  return { label: firstDay + ' – ' + dayAndMonth.format(sunday), end: nextMonday.getTime() }
}
