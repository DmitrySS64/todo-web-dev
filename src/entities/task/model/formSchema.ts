import { z } from 'zod'
import { toLocalDateTime } from '@/shared/lib'
import { taskFieldsSchema } from '@/shared/model/workspace'

export const taskFormSchema = taskFieldsSchema.extend({
  deadline: z.string().refine((value) => {
    if (!value) return true
    const time = new Date(value).getTime()
    return Number.isFinite(time) && time >= 0 && value === toLocalDateTime(time)
  }, 'Укажите дату и время'),
})

export type TaskFormValues = z.infer<typeof taskFormSchema>
