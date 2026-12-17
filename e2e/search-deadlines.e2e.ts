import { expect, test, type Page } from '@playwright/test'

test.use({ timezoneId: 'Asia/Tomsk' })

const timestamp = (local: string) => new Date(local + '+07:00').getTime()
const now = timestamp('2026-12-17T14:00:00')
const task = (
  id: string,
  text: string,
  options: { completed?: boolean; deadline?: string } = {},
) => ({
  id,
  text,
  priority: 'medium',
  createdAt: timestamp('2026-12-14T10:00:00'),
  completed: options.completed ?? false,
  ...(options.deadline && { deadlineAt: timestamp(options.deadline) }),
})
const testWorkspace = {
  version: 1,
  sortMode: 'newest',
  preferences: { font: 'sans', fontSize: 16 },
  notebooks: [
    {
      id: 'course',
      title: 'Курсовой проект',
      createdAt: timestamp('2026-12-14T09:00:00'),
      priority: 'high',
      tasks: [
        task('old-overdue', 'Старый просроченный срок', { deadline: '2026-12-13T21:00:00' }),
        task('overdue', 'Проект: просроченная отправка', { deadline: '2026-12-17T12:00:00' }),
        task('presentation', 'Проект: презентация', { deadline: '2026-12-18T18:00:00' }),
        task('week-end', 'Проект: срок в воскресенье', { deadline: '2026-12-20T23:59:00' }),
        task('next-week', 'Срок на следующей неделе', { deadline: '2026-12-21T00:00:00' }),
        task('completed', 'Проект: выполнено', {
          completed: true,
          deadline: '2026-12-16T18:00:00',
        }),
        task('completed-other', 'Другое завершённое дело', { completed: true }),
        task('without-deadline', 'Обычная заметка'),
        ...Array.from({ length: 16 }, (_, index) => ({
          ...task('extra-' + index, 'Дополнительное дело № ' + (index + 1)),
          createdAt: timestamp('2026-12-16T10:00:00') + index,
        })),
      ],
    },
    {
      id: 'personal',
      title: 'Личные заметки',
      createdAt: timestamp('2026-12-15T10:00:00'),
      updatedAt: timestamp('2026-12-16T11:00:00'),
      priority: 'low',
      tasks: [task('other', 'Проект: другой блокнот')],
    },
  ],
}

async function start(page: Page) {
  await page.clock.setFixedTime(new Date(now))
  await page.addInitScript((workspace) => {
    const key = 'todo-web-dev.workspace.v1'
    if (localStorage.getItem(key) === null) localStorage.setItem(key, JSON.stringify(workspace))
  }, testWorkspace)
  await page.goto('/')
}

test('поиск группирует результаты, открывает дело и учитывает текущий блокнот', async ({
  page,
}) => {
  await start(page)
  const search = page.getByRole('searchbox')
  await search.fill('  ПРОЕКТ ')
  const results = page.locator('main > div').getByRole('heading', { level: 2 })
  await expect(results).toHaveText(['Блокноты · 1', 'Активные дела · 4', 'Завершённые дела · 1'])
  const matches = page.getByRole('region', { name: 'Блокноты · 1' })
  await expect(matches.getByRole('link')).toHaveText(/Курсовой проект/)
  await expect(matches).not.toContainText('Личные заметки')

  const complete = page.getByRole('button', { name: 'Выполнить: Проект: презентация' })
  await complete.click()
  await expect(search).toHaveValue('  ПРОЕКТ ')
  await expect(page.getByRole('region', { name: 'Завершённые дела · 2' })).toContainText(
    'Проект: презентация',
  )
  await page.getByRole('button', { name: 'Отменить' }).click()
  await expect(complete).toBeVisible()
  await complete.click()

  await page.getByRole('link', { name: 'В блокноте: Проект: презентация' }).click()
  const focused = page.getByRole('group', { name: 'Найденное дело: Проект: презентация' })
  await expect(focused).toBeFocused()
  await expect(
    page.getByRole('list', { name: 'Завершённые дела' }).getByText('Проект: презентация'),
  ).toBeVisible()
  await page.getByRole('link', { name: 'К результатам поиска' }).click()
  await expect(search).toHaveValue('  ПРОЕКТ ')
  await page.getByRole('link', { name: 'В блокноте: Проект: презентация' }).click()
  await page.reload()
  await expect(focused).toBeFocused()
  await page.getByRole('link', { name: 'Все блокноты' }).click()
  await expect(search).toHaveValue('')

  await search.fill('проект')
  await page.getByRole('link', { name: 'Открыть блокнот «Курсовой проект»' }).click()
  await expect(search).toHaveAccessibleName('Поиск по делам блокнота')
  await search.fill('проект')
  await expect(page.getByText('Обычная заметка')).toHaveCount(0)
  await expect(page.getByText('Проект: другой блокнот')).toHaveCount(0)
  await expect(page.getByText('Проект: срок в воскресенье')).toBeVisible()
  await page.getByRole('button', { name: 'Очистить запрос' }).click()
  await expect(page.getByText('Обычная заметка')).toBeVisible()

  await search.fill('проект')
  await page.getByRole('button', { name: 'Очистить', exact: true }).click()
  const confirm = page.getByRole('dialog', { name: 'Очистить завершённые дела?' })
  await confirm.getByRole('button', { name: 'Отмена' }).click()
  await expect(page.getByText('Проект: выполнено')).toBeVisible()
  await page.getByRole('button', { name: 'Очистить', exact: true }).click()
  await confirm.getByRole('button', { name: 'Очистить', exact: true }).click()
  const empty = page.getByText('Завершённых дел пока нет').locator('..')
  await expect(empty).toHaveCSS('border-top-style', 'dashed')
  await expect(empty).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await expect(page.getByRole('button', { name: 'Очистить', exact: true })).toBeDisabled()
  await expect(search).toHaveValue('проект')
  await page.getByRole('button', { name: 'Очистить запрос' }).click()
  await page.reload()
  await expect(page.getByText('Другое завершённое дело')).toHaveCount(0)
  await expect(page.getByText('Обычная заметка')).toBeVisible()
})

test('дедлайны учитывают границу недели, сохраняются и меняют дату блокнота', async ({ page }) => {
  await start(page)
  const overdue = page.getByRole('region', { name: 'Просроченные · 2' })
  const upcoming = page.getByRole('region', { name: 'На этой неделе · 2' })
  await expect(overdue.getByRole('listitem')).toContainText([
    'Старый просроченный срок',
    'Проект: просроченная отправка',
  ])
  await expect(upcoming.getByRole('listitem')).toContainText([
    'Проект: презентация',
    'Проект: срок в воскресенье',
  ])
  await expect(page.getByText('Срок на следующей неделе')).toHaveCount(0)
  await expect(page.getByText('Проект: выполнено')).toHaveCount(0)
  await expect(page.getByText('Обычная заметка')).toHaveCount(0)

  const books = page.getByRole('list', { name: 'Список блокнотов' }).getByRole('heading')
  await expect(books).toHaveText(['Личные заметки', 'Курсовой проект'])
  await page.getByLabel('Сортировка блокнотов').selectOption('name')
  await expect(books).toHaveText(['Курсовой проект', 'Личные заметки'])
  await page.getByLabel('Сортировка блокнотов').selectOption('updated')
  await upcoming.getByRole('link', { name: /Проект: презентация/ }).click()
  const found = page.getByRole('group', { name: 'Найденное дело: Проект: презентация' })
  await expect(found).toBeFocused()
  await expect(found).toBeInViewport()
  await expect(page.getByText(/Создан 14 дек/).first()).toBeVisible()

  await page.getByLabel('Новое дело').fill('Новый срок')
  await page.getByLabel('Дедлайн (необязательно)').fill('2026-12-19T13:30')
  await page.getByRole('button', { name: 'Добавить дело' }).click()
  await page.reload()
  const newTask = page.getByRole('listitem').filter({ hasText: 'Новый срок' })
  await expect(newTask.getByText(/Дедлайн 19 дек/)).toBeVisible()
  await expect(page.getByText(/Изменён 17 дек/)).toBeVisible()
  await page.getByRole('link', { name: 'Все блокноты' }).click()
  await expect(books).toHaveText(['Курсовой проект', 'Личные заметки'])
  await expect(
    page.getByRole('region', { name: 'На этой неделе · 3' }).getByRole('listitem'),
  ).toContainText(['Проект: презентация', 'Новый срок', 'Проект: срок в воскресенье'])
  await page.getByRole('link', { name: 'Открыть блокнот «Курсовой проект»' }).click()
  await page.getByRole('button', { name: 'Редактировать дело: Новый срок' }).click()
  const editor = page.getByRole('dialog', { name: 'Редактировать дело' })
  await expect(editor.getByLabel('Дедлайн (необязательно)')).toHaveValue('2026-12-19T13:30')
  await editor.getByLabel('Дедлайн (необязательно)').fill('')
  await editor.getByRole('button', { name: 'Сохранить' }).click()
  await expect(newTask.getByText(/Дедлайн/)).toHaveCount(0)
  await page.getByRole('link', { name: 'Все блокноты' }).click()
  await expect(upcoming.getByText('Новый срок')).toHaveCount(0)
  await expect(upcoming.getByRole('listitem')).toHaveCount(2)
})
