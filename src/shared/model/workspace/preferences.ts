import { z } from 'zod'

export const fontLabels = { sans: 'Системный', serif: 'С засечками', mono: 'Моноширинный' }
export const fontOptions = ['sans', 'serif', 'mono'] as const
export const minFontSize = 14
export const maxFontSize = 22

export const preferencesSchema = z.object({
  font: z.enum(fontOptions),
  fontSize: z.number().int().min(minFontSize).max(maxFontSize),
})

export type Preferences = z.infer<typeof preferencesSchema>
export const defaultPreferences: Preferences = { font: 'sans', fontSize: 16 }
