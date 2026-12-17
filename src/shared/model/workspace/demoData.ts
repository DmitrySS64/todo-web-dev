// src/shared/model/workspace/demoData.ts
import { createIdentity } from '@/shared/lib'
import type { Notebook, Task } from './schema'
import type { Priority } from './priority'


const HOUR = 3_600_000
const DAY = 24 * HOUR

function makeTask(
  text: string,
  priority: Priority,
  options: { completed?: boolean; offsetMs?: number } = {},
): Task {
  return {
    ...createIdentity(),
    text,
    priority,
    completed: options.completed ?? false,
    deadlineAt: options.offsetMs !== undefined ? Date.now() + options.offsetMs : undefined,
  }
}

export function createDemoNotebooks(): Notebook[] {
  const now = Date.now()

  const presets: {
    title: string
    priority: Priority
    updatedOffset: number
    tasks: Task[]
  }[] = [
    {
      title: 'Курсовой проект',
      priority: 'high',
      updatedOffset: -HOUR,
      tasks: [
        makeTask('Сдать пояснительную записку на проверку', 'high', { offsetMs: -4 * HOUR }), // просрочено
        makeTask('Подготовить презентацию и речь для защиты', 'high', { offsetMs: DAY }),
        makeTask('Проверить адаптив карточек на узких экранах', 'medium', { offsetMs: 2 * DAY }),
        makeTask('Спроектировать архитектуру FSD и сторы', 'high', { completed: true }),
      ],
    },
    {
      title: 'Учёба',
      priority: 'high',
      updatedOffset: -3 * HOUR,
      tasks: [
        makeTask('Закрыть лабораторную по базам данных', 'high', { offsetMs: 18 * HOUR }),
        makeTask('Повторить билеты к зачёту по алгоритмам', 'medium', { offsetMs: 3 * DAY }),
        makeTask('Сдать тест по компьютерным сетям', 'low', { completed: true }),
      ],
    },
    {
      title: 'Дом',
      priority: 'medium',
      updatedOffset: -DAY,
      tasks: [
        makeTask('Передать показания счётчиков воды и света', 'high', { offsetMs: -DAY }), // просрочено
        makeTask('Разобрать рабочий стол и кабели', 'low'),
        makeTask('Полить цветы на балконе', 'low', { completed: true }),
      ],
    },
    {
      title: 'Поездка',
      priority: 'medium',
      updatedOffset: -2 * DAY,
      tasks: [
        makeTask('Купить билеты на поезд и забронировать отель', 'high', { offsetMs: 2 * DAY }),
        makeTask('Собрать аптечку и зарядные устройства', 'medium'),
        makeTask('Проверить срок действия документов', 'medium', { completed: true }),
      ],
    },
    {
      title: 'Покупки',
      priority: 'low',
      updatedOffset: -3 * DAY,
      tasks: [
        makeTask('Кофе в зёрнах, овсяное молоко и фрукты', 'medium', { offsetMs: 5 * HOUR }),
        makeTask('Заказать новый коврик для мыши', 'low'),
        makeTask('Батарейки ААА для пульта', 'low', { completed: true }),
      ],
    },
    {
      title: 'Чтение',
      priority: 'low',
      updatedOffset: -5 * DAY,
      tasks: [
        makeTask('Дочитать главы про реактивность в документации TanStack', 'medium'),
        makeTask('Роберт Мартин — Чистая архитектура', 'low'),
        makeTask('Статья про Feature-Sliced Design v2.1', 'low', { completed: true }),
      ],
    },
  ]

  return presets.map(({ title, priority, updatedOffset, tasks }) => {
    const identity = createIdentity()
    return {
      ...identity,
      title,
      priority,
      updatedAt: now + updatedOffset,
      tasks,
    }
  })
}
