import { describe, expect, it } from 'vitest'
import { DIRECTIONS, FAMILIES, contrastRatio, familyFor } from './families'

describe('contrastRatio', () => {
  it('preto no branco = 21', () => expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 0))
  it('igual = 1', () => expect(contrastRatio('#1e5bc6', '#1e5bc6')).toBeCloseTo(1, 5))
})

describe('familyFor', () => {
  it.each([
    ['Barbearia', 'barbearia'],
    ['Salão de beleza', 'beleza'],
    ['Clínica de estética', 'beleza'],
    ['Clínica odontológica', 'saude'],
    ['Fisioterapia', 'saude'],
    ['Psicólogo', 'saude'],
    ['Restaurante', 'alimentacao'],
    ['Pizzaria', 'alimentacao'],
    ['Lanchonete', 'alimentacao'],
    ['Padaria', 'doces'],
    ['Açaí', 'doces'],
    ['Confeitaria', 'doces'],
    ['Pet shop', 'pet'],
    ['Clínica veterinária', 'pet'],
    ['Oficina mecânica', 'automotivo'],
    ['Lava-rápido', 'automotivo'],
    ['Academia', 'fitness'],
    ['Estúdio de pilates', 'fitness'],
    ['Advogado', 'profissional'],
    ['Contabilidade', 'profissional'],
    ['Imobiliária', 'profissional'],
    ['Autoescola', 'profissional'],
    ['Loja de roupas', 'varejo'],
    ['Ótica', 'varejo'],
    ['Floricultura', 'varejo'],
    ['Chaveiro', 'generico'],
    ['', 'generico'],
    [null, 'generico'],
  ])('%s → %s', (cat, fam) => expect(familyFor(cat).key).toBe(fam))
})

describe('famílias', () => {
  it('todas têm as 3 direções com paleta completa e texto legível (≥ 4.5:1)', () => {
    for (const f of Object.values(FAMILIES)) {
      for (const d of DIRECTIONS) {
        const p = f.palettes[d.key]
        expect(p, `${f.key}/${d.key}`).toBeDefined()
        for (const k of ['bg', 'surface', 'text', 'muted', 'accent', 'onAccent'] as const) expect(p[k], `${f.key}/${d.key}/${k}`).toMatch(/^#[0-9a-f]{6}$/i)
        expect(contrastRatio(p.text, p.bg), `${f.key}/${d.key} text/bg`).toBeGreaterThanOrEqual(4.5)
        expect(contrastRatio(p.text, p.surface), `${f.key}/${d.key} text/surface`).toBeGreaterThanOrEqual(4.5)
        expect(contrastRatio(p.muted, p.bg), `${f.key}/${d.key} muted/bg`).toBeGreaterThanOrEqual(4.5)
        expect(contrastRatio(p.onAccent, p.accent), `${f.key}/${d.key} onAccent/accent`).toBeGreaterThanOrEqual(4.5)
      }
      expect(f.sections.length).toBeGreaterThanOrEqual(5)
      expect(f.voice.write.length).toBeGreaterThanOrEqual(2)
      expect(f.voice.avoid.length).toBeGreaterThanOrEqual(2)
      expect(f.schemaType).toMatch(/^[A-Z][A-Za-z]+$/)
    }
  })
})
