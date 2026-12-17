export const priorities = ['low', 'medium', 'high'] as const
export type Priority = (typeof priorities)[number]

export const priorityLabels: Record<Priority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
}

export const priorityRank: Record<Priority, number> = { low: 0, medium: 1, high: 2 }
