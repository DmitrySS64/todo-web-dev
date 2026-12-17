import { updateWorkspace, type Preferences } from '@/shared/model/workspace'

export function updatePreferences(values: Partial<Preferences>) {
  updateWorkspace((workspace) => ({
    ...workspace,
    preferences: { ...workspace.preferences, ...values },
  }))
}
