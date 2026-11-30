import type { SiteStatus } from './site-status'
import { tierOf, type Tier } from './score'

// redes e franquias de academia (comparadas sem acentos nem espaços)
const CHAINS = [
  'smartfit',
  'bluefit',
  'selfit',
  'bioritmo',
  'panobianco',
  'curves',
  'skyfit',
  'bodytech',
  'pratiquefitness',
  'justfit',
  'ironberg',
  'contours',
  'redfit',
  'velocityfit',
  'velocityspinning',
  'f45training',
  'anytimefitness',
]

const squash = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')

export function isChain(name?: string | null): boolean {
  const n = squash(name ?? '')
  return CHAINS.some((c) => n.includes(c))
}

// equipamentos públicos (prefeitura, praças) — não são clientes
const PUBLIC_PATTERNS = [/ao ar livre/, /\bati\b/, /terceira idade/, /academia da saude/, /academia popular/, /\bpraca\b/]

export function isPublicGym(name?: string | null): boolean {
  const n = (name ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
  return PUBLIC_PATTERNS.some((r) => r.test(n))
}

export type GymScoreInput = {
  ratingsCount?: number | null
  rating?: number | null
  phone: { isMobile: boolean } | null
  siteStatus: SiteStatus
  chain: boolean
}

function sizePoints(n: number) {
  if (n < 10) return 5
  if (n < 30) return 18
  if (n <= 400) return 35
  if (n <= 1000) return 22
  return 10
}

function ratingPoints(r?: number | null) {
  if (r == null) return 8
  if (r >= 4.5) return 20
  if (r >= 4.0) return 14
  if (r >= 3.5) return 6
  return 0
}

/** Potencial de uma academia comprar o CRM (0–100). Redes ficam no máximo 20. */
export function gymScore(i: GymScoreInput): { score: number; tier: Tier } {
  let score =
    sizePoints(Math.max(0, i.ratingsCount ?? 0)) +
    ratingPoints(i.rating) +
    (i.phone ? (i.phone.isMobile ? 25 : 10) : 0) +
    (i.siteStatus === 'none' ? 0 : 10) +
    (i.chain ? 0 : 10)
  if (i.chain) score = Math.min(score, 20)
  return { score, tier: tierOf(score) }
}

export const GYM_TYPES = [
  { key: 'academia', label: 'Academia', term: 'academia' },
  { key: 'crossfit', label: 'CrossFit', term: 'crossfit' },
  { key: 'pilates', label: 'Pilates', term: 'studio de pilates' },
  { key: 'funcional', label: 'Funcional', term: 'treinamento funcional' },
  { key: 'lutas', label: 'Lutas', term: 'academia de lutas' },
] as const
