import { describe, expect, it } from 'vitest'
import { gymScore, isChain } from './gym'

describe('isChain', () => {
  it.each([
    'Smart Fit - Piracicaba Centro',
    'SMARTFIT',
    'BLUEFIT Academias',
    'Selfit Academias - Paulista',
    'Academia Bio Ritmo',
    'Panobianco Academia',
    'Curves Piracicaba',
    'Skyfit Academia',
    'Bodytech',
    'Pratique Fitness',
    'Just Fit',
    'Ironberg Piracicaba',
  ])('%s é rede', (n) => expect(isChain(n)).toBe(true))
  it.each(['Academia Corpo em Forma', 'CT Fight Club', 'Studio Pilates Ana', 'Fit Center Bairro Alto', 'Academia Smart Corpo'])('%s é independente', (n) =>
    expect(isChain(n)).toBe(false),
  )
})

describe('gymScore', () => {
  const base = { ratingsCount: 120, rating: 4.7, phone: { isMobile: true }, siteStatus: 'social' as const, chain: false }
  it('academia de bairro ideal = 100', () => expect(gymScore(base)).toEqual({ score: 100, tier: 'alto' }))
  it('porte: muito pequena ou muito grande vale menos', () => {
    expect(gymScore({ ...base, ratingsCount: 5 }).score).toBe(70)
    expect(gymScore({ ...base, ratingsCount: 20 }).score).toBe(83)
    expect(gymScore({ ...base, ratingsCount: 700 }).score).toBe(87)
    expect(gymScore({ ...base, ratingsCount: 3000 }).score).toBe(75)
  })
  it('nota, telefone e presença online', () => {
    expect(gymScore({ ...base, rating: 4.2 }).score).toBe(94)
    expect(gymScore({ ...base, rating: null }).score).toBe(88)
    expect(gymScore({ ...base, phone: { isMobile: false } }).score).toBe(85)
    expect(gymScore({ ...base, phone: null }).score).toBe(75)
    expect(gymScore({ ...base, siteStatus: 'none' }).score).toBe(90)
    expect(gymScore({ ...base, siteStatus: 'has_site' }).score).toBe(100)
  })
  it('rede/franquia fica no máximo 20', () => expect(gymScore({ ...base, chain: true })).toEqual({ score: 20, tier: 'baixo' }))
})

import { isPublicGym } from './gym'
describe('isPublicGym', () => {
  it.each(['Academia ao Ar Livre "Paulo Vitti - Paulim"', 'ATI - Academia da Terceira Idade', 'Academia da Saúde Vila Rezende', 'Academia ao ar livre Praça José Bonifácio', 'Academia Popular da Praça'])(
    '%s é pública',
    (n) => expect(isPublicGym(n)).toBe(true),
  )
  it.each(['Musclefit Academia - Santa Terezinha', 'CT Livre Fight', 'Academia Saúde & Forma'])('%s não é pública', (n) => expect(isPublicGym(n)).toBe(false))
})
