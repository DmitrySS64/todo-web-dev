import { expect, test } from '@playwright/test'

test('блокноты, дела, поиск, сортировка, настройки и сохранение', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Новый блокнот' }).click()
  const name = page.getByRole('textbox', { name: 'Название' })
  await expect(name).toBeFocused()
  await page.getByRole('button', { name: 'Создать блокнот', exact: true }).click()
  await expect(page.getByRole('alert')).toHaveText('Введите название блокнота')
  await name.fill('Учёба')
  await page.getByRole('radio', { name: 'Высокий' }).check()
  await page.getByRole('button', { name: 'Создать блокнот', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Учёба' })).toBeVisible()
  await expect(page.getByText('Высокий приоритет')).toHaveClass(/bg-rose-100/)
  const taskInput = page.getByRole('textbox', { name: 'Новое дело' })
  await expect(taskInput).toBeFocused()

  for (const [text, priority] of [
    ['Билеты', 'high'],
    ['Черновик', 'low'],
    ['Аттестация', 'medium'],
  ] as const) {
    await taskInput.fill(text)
    await page.getByLabel('Приоритет дела').selectOption(priority)
    await taskInput.press('Enter')
    await expect(page.getByText(text, { exact: true })).toBeVisible()
  }

  const taskTexts = page.getByRole('list', { name: 'Активные дела' }).locator('[data-task-text]')
  await expect(taskTexts).toHaveText(['Аттестация', 'Черновик', 'Билеты'])
  await expect(
    taskTexts.first().locator('xpath=ancestor::div[starts-with(@id, "task-")]'),
  ).toHaveCSS('animation-name', 'enter')
  const sort = page.getByLabel('Сортировка дел')
  await sort.selectOption('oldest')
  await expect(taskTexts).toHaveText(['Билеты', 'Черновик', 'Аттестация'])
  await sort.selectOption('priority')
  await expect(taskTexts).toHaveText(['Билеты', 'Аттестация', 'Черновик'])
  await sort.selectOption('name')
  await expect(taskTexts).toHaveText(['Аттестация', 'Билеты', 'Черновик'])

  await page.getByRole('button', { name: 'Редактировать дело: Черновик' }).click()
  await page.getByLabel('Текст дела').fill('Анализ материалов')
  const editor = page.getByRole('dialog', { name: 'Редактировать дело' })
  await editor.getByLabel('Приоритет дела').selectOption('high')
  await editor.getByRole('button', { name: 'Сохранить' }).click()
  const check = page.getByRole('checkbox', { name: 'Выполнено: Анализ материалов' })
  await check.check()
  await expect(taskTexts).toHaveText(['Аттестация', 'Билеты'])
  const completedText = page
    .getByRole('list', { name: 'Завершённые дела' })
    .locator('[data-task-text]')
  await expect(completedText).toHaveText('Анализ материалов')
  await expect(completedText).toHaveCSS('text-decoration-line', 'line-through')

  await page.getByRole('button', { name: 'Удалить дело: Аттестация' }).click()
  await page
    .getByRole('dialog', { name: 'Удалить дело?' })
    .getByRole('button', { name: 'Отмена' })
    .click()
  await expect(page.getByText('Аттестация', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Удалить дело: Аттестация' }).click()
  await page
    .getByRole('dialog', { name: 'Удалить дело?' })
    .getByRole('button', { name: 'Удалить', exact: true })
    .click()
  await page.reload()
  await expect(page.getByText('Аттестация', { exact: true })).toHaveCount(0)
  await expect(check).toBeChecked()
  await expect(sort).toHaveValue('name')

  await page.getByRole('button', { name: 'Редактировать блокнот' }).click()
  await name.fill('Университет')
  await page.getByRole('radio', { name: 'Низкий' }).check()
  await page.getByRole('button', { name: 'Сохранить' }).click()
  await expect(page.getByText('Низкий приоритет')).toHaveClass(/bg-emerald-100/)

  await page.getByRole('button', { name: 'Настройки оформления' }).click()
  await page.getByLabel('Шрифт', { exact: true }).selectOption('serif')
  await page.getByRole('slider', { name: 'Размер текста' }).press('ArrowRight')
  await page.getByRole('button', { name: 'Готово' }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-font', 'serif')
  await expect(page.locator('html')).toHaveCSS('font-size', '17px')
  await expect(page.getByRole('heading', { name: 'Университет' })).toBeVisible()

  await page.getByRole('link', { name: 'Все блокноты' }).click()
  await page.getByRole('searchbox').fill('МАТЕРИАЛОВ')
  await page.getByRole('link', { name: 'В блокноте: Анализ материалов' }).click()
  await expect(page.getByRole('group', { name: 'Найденное дело: Анализ материалов' })).toBeFocused()

  await page.getByRole('button', { name: 'Удалить блокнот' }).click()
  await page
    .getByRole('dialog', { name: 'Удалить блокнот?' })
    .getByRole('button', { name: 'Удалить', exact: true })
    .click()
  await expect(page.getByText('Ничего не найдено')).toBeVisible()
  await page.reload()
  await expect(page.getByRole('searchbox')).toHaveValue('')
  await expect(page.getByRole('heading', { name: 'Создайте первый блокнот' })).toBeVisible()
})

test('настройки и создание доступны на узком экране при максимальном размере текста', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Настройки оформления' }).click()
  await page.getByRole('slider', { name: 'Размер текста' }).press('End')
  await page.getByRole('button', { name: 'Готово' }).click()
  await expect(page.locator('html')).toHaveCSS('font-size', '22px')
  await page.getByRole('button', { name: 'Новый блокнот' }).click()
  await page.getByRole('textbox', { name: 'Название' }).fill('Список покупок и дел на выходные')
  await page.getByRole('button', { name: 'Создать блокнот', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Список покупок и дел на выходные',
  )
  const width = await page.evaluate(() => document.documentElement.scrollWidth)
  expect(width).toBe(360)
})
