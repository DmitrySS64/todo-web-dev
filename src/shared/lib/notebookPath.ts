export function notebookPath(id: string, taskId?: string, fromSearch = false) {
  const params = new URLSearchParams()
  if (taskId) params.set('task', taskId)
  if (fromSearch) params.set('from', 'search')
  return '/notebooks/' + encodeURIComponent(id) + (params.size ? '?' + params : '')
}

export function taskAnchorId(taskId: string) {
  return 'task-' + taskId
}
