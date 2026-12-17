import { expect, test } from '@playwright/test'

test('данные синхронизируются между вкладками, поисковый запрос остаётся в памяти вкладки', async ({
  page,
  context,
}) => {
  const otherTab = await context.newPage()
  await page.goto('/')
  await otherTab.goto('/')
  await expect(otherTab.getByRole('heading', { name: 'Создайте первый блокнот' })).toBeVisible()

  await page.getByRole('button', { name: 'Новый блокнот' }).click()
  await page.getByRole('textbox', { name: 'Название' }).fill('Синхронизация')
  await page.getByRole('button', { name: 'Создать блокнот', exact: true }).click()
  const otherCard = otherTab.getByRole('link', { name: 'Открыть блокнот «Синхронизация»' })
  await expect(otherCard).toBeVisible()

  const saved = await otherTab.evaluate(() => JSON.stringify(localStorage))
  await otherTab.getByRole('searchbox').fill('Синхронизация')
  await expect(otherTab.getByRole('heading', { name: 'Результаты поиска' })).toBeVisible()
  expect(await otherTab.evaluate(() => JSON.stringify(localStorage))).toBe(saved)
  expect(new URL(otherTab.url()).hash).not.toContain('q=')
  await expect(page.getByRole('searchbox')).toHaveValue('')

  await page.getByRole('textbox', { name: 'Новое дело' }).fill('Проверить изменения')
  await page.getByRole('button', { name: 'Добавить дело' }).click()
  await otherCard.click()
  await expect(
    otherTab.getByRole('checkbox', { name: 'Выполнено: Проверить изменения' }),
  ).toBeVisible()

  await otherTab.getByRole('checkbox', { name: 'Выполнено: Проверить изменения' }).check()
  await expect(page.getByRole('list', { name: 'Завершённые дела' })).toContainText(
    'Проверить изменения',
  )
  await otherTab.getByRole('link', { name: 'К результатам поиска' }).click()
  await expect(otherTab.getByRole('searchbox')).toHaveValue('Синхронизация')
  await otherTab.reload()
  await expect(otherTab.getByRole('searchbox')).toHaveValue('')
  await expect(otherCard).toBeVisible()
})
