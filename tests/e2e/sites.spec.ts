import { expect, test } from '@playwright/test'
import { login } from './helpers'
import { resetData, testDb } from './db'

test.beforeEach(async () => {
  await resetData()
})

test('gerar prompt de site a partir de um lead', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  const sb = await testDb()
  const { data: lead } = await sb
    .from('leads')
    .insert({ name: 'Barbearia Navalha', phone: '5519999990000', phone_is_mobile: true, city: 'Piracicaba, SP', category: 'Barbearia', source: 'manual', rating: 4.7, ratings_count: 210 })
    .select('id')
    .single()

  await login(page)
  await page.goto(`/leads/${lead!.id}`)
  await page.getByRole('link', { name: 'Gerar site' }).click()
  await expect(page).toHaveURL(/\/sites\?lead=/)
  await expect(page.getByLabel('Nome do negócio')).toHaveValue('Barbearia Navalha')
  await expect(page.getByLabel('Cidade')).toHaveValue('Piracicaba, SP')

  await page.getByLabel('Serviços e preços').fill('Corte - R$ 40\nBarba - R$ 30')
  await page.getByLabel('Moderna').check()
  await page.getByRole('button', { name: 'Gerar prompt' }).click()

  const out = page.getByLabel('Prompt gerado')
  await expect(out).toHaveValue(/Barbearia Navalha/)
  await expect(out).toHaveValue(/wa\.me\/5519999990000/)
  await expect(out).toHaveValue(/Space Grotesk/)
  await expect(out).toHaveValue(/4,7 estrelas com 210 avaliações/)
  await expect(out).toHaveValue(/- Corte - R\$ 40/)

  await page.getByRole('button', { name: 'Copiar prompt' }).click()
  await expect(page.getByText('Prompt copiado')).toBeVisible()

  await page.goto('/sites')
  const hist = page.getByTestId('site-prompt-history')
  await expect(hist).toContainText('Barbearia Navalha')
  await expect(hist).toContainText('Moderna')
})

test('gerar prompt sem lead, preenchendo à mão', async ({ page }) => {
  await login(page)
  await page.goto('/sites')
  await page.getByLabel('Nome do negócio').fill('Doce Lar Confeitaria')
  await page.getByLabel('Categoria').fill('Confeitaria')
  await page.getByRole('button', { name: 'Gerar prompt' }).click()
  await expect(page.getByLabel('Prompt gerado')).toHaveValue(/"@type": "Bakery"/)
  await expect(page.getByLabel('Prompt gerado')).toHaveValue(/WhatsApp: não informado/)
})
