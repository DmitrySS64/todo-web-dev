import { z } from 'zod'
import { defaultPreferences, preferencesSchema } from './preferences'
import { priorities } from './priority'

export const sortModes = ['newest', 'oldest', 'priority', 'name'] as const
export type SortMode = (typeof sortModes)[number]

const notebookSortModes = ['updated', 'name'] as const
export type NotebookSortMode = (typeof notebookSortModes)[number]

export const notebookTitleLimit = 60
export const taskTextLimit = 300

export const notebookFieldsSchema = z.object({
  title: z.string().trim().min(1, 'Введите название блокнота').max(notebookTitleLimit),
  priority: z.enum(priorities),
})

export const taskFieldsSchema = z.object({
  text: z.string().trim().min(1, 'Введите текст дела').max(taskTextLimit),
  priority: z.enum(priorities),
})

const timestampSchema = z.number().int().nonnegative().max(8_640_000_000_000_000)
const identitySchema = z.object({
  id: z.string().min(1),
  createdAt: timestampSchema,
})
const taskSchema = taskFieldsSchema.extend(identitySchema.shape).extend({
  completed: z.boolean(),
  deadlineAt: timestampSchema.optional(),
})
const notebookSchema = notebookFieldsSchema
  .extend(identitySchema.shape)
  .extend({
    tasks: z.array(taskSchema),
    updatedAt: timestampSchema.optional(),
  })
  .transform((notebook) => ({ ...notebook, updatedAt: notebook.updatedAt ?? notebook.createdAt }))

export const workspaceSchema = z.object({
  version: z.literal(1),
  notebooks: z.array(notebookSchema),
  preferences: preferencesSchema,
  sortMode: z.enum(sortModes),
  notebookSortMode: z.enum(notebookSortModes).default('updated'),
})

export type Task = z.infer<typeof taskSchema>
export type Notebook = z.infer<typeof notebookSchema>
export type Workspace = z.infer<typeof workspaceSchema>

export const emptyWorkspace: Workspace = {
  version: 1,
  notebooks: [],
  preferences: defaultPreferences,
  sortMode: 'newest',
  notebookSortMode: 'updated',
}
