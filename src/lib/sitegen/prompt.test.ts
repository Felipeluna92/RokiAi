import { describe, expect, it } from 'vitest'
import { buildSitePrompt, type SiteInput } from './prompt'

const base: SiteInput = {
  name: 'Barbearia do Zé',
  category: 'Barbearia',
  city: 'Piracicaba, SP',
  neighborhood: 'Centro',
  address: 'Rua XV de Novembro, 380',
  phone: '5519999998888',
  hours: 'Seg a sex 9h–19h · Sáb 8h–14h',
  services: 'Corte - R$ 40\nBarba - R$ 30\nCombo - R$ 60',
  differentials: 'Cerveja gelada enquanto espera\nAtendimento com hora marcada',
  instagram: '@barbeariadoze',
  rating: 4.8,
  ratingsCount: 312,
  hasPhotos: true,
  brandColors: '',
  direction: 'classica',
  credit: true,
}

describe('buildSitePrompt', () => {
  const p = buildSitePrompt(base)

  it('tem as seções de direção de marca na ordem', () => {
    const order = ['Contexto e objetivo', 'Essência', 'Voz e escrita', 'Direção visual', 'Estrutura da página', 'Dados do negócio', 'Requisitos técnicos', 'Checklist', 'Entrega']
    const idx = order.map((h) => p.indexOf(`## ${h}`))
    expect(idx.every((i) => i >= 0)).toBe(true)
    expect([...idx].sort((a, b) => a - b)).toEqual(idx)
  })
  it('usa os dados reais', () => {
    expect(p).toContain('Barbearia do Zé')
    expect(p).toContain('Piracicaba, SP')
    expect(p).toContain('Rua XV de Novembro, 380')
    expect(p).toContain('- Corte - R$ 40')
    expect(p).toContain('@barbeariadoze')
    expect(p).toContain('4,8 estrelas')
    expect(p).toContain('312 avaliações')
  })
  it('link do WhatsApp com mensagem pronta', () => {
    expect(p).toContain('https://wa.me/5519999998888?text=')
    expect(p).toContain(encodeURIComponent('Olá! Vi o site da Barbearia do Zé e quero agendar um horário.'))
  })
  it('direção visual escolhida com paleta, fontes e tipo schema.org da família', () => {
    expect(p).toContain('Clássica')
    expect(p).toContain('#8a5a2b')
    expect(p).toContain('Fraunces')
    expect(p).toContain('"@type": "BarberShop"')
  })
  it('assinatura opcional', () => {
    expect(p).toContain('Site por Roki Sites')
    expect(buildSitePrompt({ ...base, credit: false })).not.toContain('Site por Roki Sites')
  })
  it('cores da marca do cliente têm prioridade', () => {
    expect(buildSitePrompt({ ...base, brandColors: 'vinho e dourado' })).toContain('vinho e dourado')
  })
  it('dados ausentes: manda omitir, nunca inventar', () => {
    const q = buildSitePrompt({ ...base, hours: '', services: '', address: '', rating: null, ratingsCount: null, instagram: '', differentials: '', hasPhotos: false, phone: null })
    expect(q).toContain('Horários: não informados')
    expect(q).toContain('Serviços e preços: não informados')
    expect(q).toContain('Nunca invente')
    expect(q).toContain('placeholders')
    expect(q).not.toContain('estrelas com')
    expect(q).toContain('WhatsApp: não informado')
  })
  it('cidade e estado separados no schema; abertura sem repetição', () => {
    expect(p).toContain('"addressLocality": "Piracicaba"')
    expect(p).toContain('"addressRegion": "SP"')
    expect(p).toContain('"addressCountry": "BR"')
    expect(p).toContain('(barbearia · Centro, Piracicaba, SP)')
    expect(p).not.toContain('no Google no Google')
    expect(p).not.toMatch(/avaliações no Google\n.*avaliações no Google/)
  })
  it.each([
    ['Clínica veterinária', 'VeterinaryCare'],
    ['Açaí', 'IceCreamShop'],
    ['Cafeteria', 'CafeOrCoffeeShop'],
    ['Advogado', 'LegalService'],
    ['Contabilidade', 'AccountingService'],
    ['Imobiliária', 'RealEstateAgent'],
    ['Pizzaria', 'Restaurant'],
  ])('schema de %s → %s', (category, type) => {
    expect(buildSitePrompt({ ...base, category })).toContain(`"@type": "${type}"`)
  })
  it('família muda conforme a categoria', () => {
    const q = buildSitePrompt({ ...base, name: 'HelloDent', category: 'Clínica odontológica', direction: 'moderna' })
    expect(q).toContain('"@type": "Dentist"')
    expect(q).toContain('Space Grotesk')
    expect(q).toContain('Marcar consulta pelo WhatsApp')
  })
})
