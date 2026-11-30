import { expect, test } from '@playwright/test'
import { login } from './helpers'
import { resetData } from './db'

const gym = (id: string, name: string, over: Record<string, unknown> = {}) => ({
  placeId: id,
  name,
  address: 'Rua B, 2 - Piracicaba',
  phoneRaw: '+55 19 98888-0001',
  phone: { digits: '5519988880001', isMobile: true },
  websiteUri: 'https://instagram.com/x',
  siteStatus: 'social',
  rating: 4.8,
  ratingsCount: 150,
  mapsUrl: 'https://maps.google.com/?cid=2',
  score: 100,
  tier: 'alto',
  chain: false,
  ...over,
})

test.beforeEach(async () => {
  await resetData()
})

test('aba de academias: redes escondidas, salvar como lead CRM e filtrar', async ({ page }) => {
  await login(page)
  await page.goto('/prospectar?modo=crm')
  await expect(page.getByRole('link', { name: 'Academias (CRM)' })).toHaveAttribute('aria-current', 'page')
  await expect(page.getByLabel('CrossFit')).toBeVisible()
  await expect(page.getByLabel('Quantidade')).toBeVisible()

  await page.evaluate(
    (s) => sessionStorage.setItem('rokiai:prospect:crm', JSON.stringify(s)),
    {
      city: 'Piracicaba, SP',
      category: 'Academias',
      results: [
        gym('g1', 'Academia Corpo em Forma'),
        gym('g2', 'Studio Força Total', { siteStatus: 'has_site', websiteUri: 'https://forca.com.br', score: 90 }),
        gym('g3', 'Smart Fit - Centro', { chain: true, score: 20, tier: 'baixo', ratingsCount: 2000 }),
      ],
    },
  )
  await page.reload()
  const cards = page.getByTestId('prospect-card')
  await expect(cards).toHaveCount(2) // rede escondida; quem tem site aparece
  await page.getByLabel('Mostrar redes e franquias').check()
  await expect(cards).toHaveCount(3)
  await expect(cards.filter({ hasText: 'Smart Fit' }).getByText('Rede', { exact: true })).toBeVisible()
  await page.getByLabel('Mostrar redes e franquias').uncheck()

  await page.getByLabel('Selecionar todos').check()
  await page.getByRole('button', { name: /Salvar 2 selecionados/ }).click()
  await expect(page.getByText('2 leads salvos')).toBeVisible()

  await page.goto('/leads?produto=crm')
  const rows = page.getByTestId('lead-row').filter({ visible: true })
  await expect(rows).toHaveCount(2)
  await expect(rows.first()).toContainText('CRM')
  await page.goto('/leads?produto=site')
  await expect(page.getByTestId('lead-row').filter({ visible: true })).toHaveCount(0)

  // modelo de abordagem do CRM aparece no WhatsApp do lead
  await page.goto('/leads?produto=crm')
  await page.getByRole('link', { name: 'Academia Corpo em Forma' }).first().click()
  await page.getByRole('button', { name: 'Chamar no WhatsApp' }).click()
  await expect(page.getByRole('dialog').getByLabel('Modelo')).toContainText('Abordagem academia')
  await expect(page.getByRole('dialog').getByLabel('Mensagem')).toHaveValue(/Academia Corpo em Forma/)
})

test('a aba Sites continua igual e separada', async ({ page }) => {
  await login(page)
  await page.goto('/prospectar')
  await expect(page.getByRole('link', { name: 'Sites' })).toHaveAttribute('aria-current', 'page')
  await expect(page.getByLabel('Categoria')).toBeVisible()
})
