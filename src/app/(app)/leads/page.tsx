import Link from 'next/link'
import { CalendarClock, Plus } from 'lucide-react'
import { Stars } from '@/components/stars'
import { PageHeader } from '@/components/page-header'
import { Badge } from '@/components/ui/badge'
import { buttonClass } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { requireUser } from '@/lib/auth'
import { STAGE_LABEL, STAGES, type Stage } from '@/lib/billing/metrics'
import { formatDate, formatPhoneDigits, todayInSaoPaulo } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Lead } from '@/lib/types'
import { sortLeads, type LeadSort } from '@/lib/leads'
import { TIER_LABEL, tierOf } from '@/lib/prospect/score'
import { SortSelect } from './sort-select'
import { fetchAllPages } from '@/lib/paginate'

export const metadata = { title: 'Leads · RokiAi' }

// selos do funil conforme o design system Roki Sites
const STAGE_TONE = { novo: 'blue', contatado: 'violet', proposta: 'yellow', fechado: 'green', perdido: 'gray' } as const
const TIER_TONE = { alto: 'green', medio: 'yellow', baixo: 'gray' } as const


function LeadRow({ lead, today }: { lead: Lead; today: string }) {
  const late = lead.next_contact_at && lead.next_contact_at <= today && !['fechado', 'perdido'].includes(lead.stage)
  return (
    <Card data-testid="lead-row" className="flex flex-col gap-1 p-3">
      <div className="flex items-start justify-between gap-2">
        <Link href={`/leads/${lead.id}`} className="font-medium hover:underline">
          {lead.name}
        </Link>
        <div className="flex shrink-0 gap-1">
          {lead.product === 'crm' && <Badge tone="blue">CRM</Badge>}
          <Badge tone={STAGE_TONE[lead.stage]}>{STAGE_LABEL[lead.stage]}</Badge>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Stars rating={lead.rating} count={lead.ratings_count} />
        {lead.potential_score != null && (
          <Badge tone={TIER_TONE[tierOf(lead.potential_score)]}>
            {TIER_LABEL[tierOf(lead.potential_score)]} · {lead.potential_score}
          </Badge>
        )}
      </div>
      <p className="text-xs text-ink-muted">
        {[lead.category, lead.city, formatPhoneDigits(lead.phone)].filter(Boolean).join(' · ')}
      </p>
      {lead.next_contact_at && (
        <p className={cn('flex items-center gap-1 text-xs', late ? 'font-medium text-danger' : 'text-ink-muted')}>
          <CalendarClock className="h-3.5 w-3.5" /> Próximo contato: {formatDate(lead.next_contact_at)}
        </p>
      )}
    </Card>
  )
}

export default async function LeadsPage({ searchParams }: PageProps<'/leads'>) {
  const sp = await searchParams
  const stage = (typeof sp.stage === 'string' && (STAGES as string[]).includes(sp.stage) ? sp.stage : null) as Stage | null
  const q = typeof sp.q === 'string' ? sp.q.trim().toLowerCase() : ''
  const sort: LeadSort = sp.sort === 'estrelas' || sp.sort === 'recentes' ? sp.sort : 'prioridade'
  const product = sp.produto === 'crm' || sp.produto === 'site' ? sp.produto : null
  const { supabase } = await requireUser()
  const all = await fetchAllPages<Lead>((from, to) =>
    supabase.from('leads').select('*').order('updated_at', { ascending: false }).order('id').range(from, to),
  )
  const today = todayInSaoPaulo()

  const matches = (l: Lead) =>
    !q || [l.name, l.city, l.category, l.phone].some((v) => v?.toLowerCase().includes(q))
  const filtered = sortLeads(all.filter((l) => matches(l) && (!product || l.product === product)), sort)
  const forToday = all
    .filter((l) => l.next_contact_at && l.next_contact_at <= today && !['fechado', 'perdido'].includes(l.stage))
    .sort((a, b) => a.next_contact_at!.localeCompare(b.next_contact_at!))
  const counts = Object.fromEntries(STAGES.map((s) => [s, filtered.filter((l) => l.stage === s).length])) as Record<Stage, number>
  const list = stage ? filtered.filter((l) => l.stage === stage) : filtered

  const tab = (s: Stage | null, label: string, n: number) => {
    const params = new URLSearchParams()
    if (s) params.set('stage', s)
    if (q) params.set('q', q)
    if (sort !== 'prioridade') params.set('sort', sort)
    if (product) params.set('produto', product)
    return (
      <Link
        key={s ?? 'todos'}
        href={`/leads${params.size ? `?${params}` : ''}`}
        className={cn(
          'shrink-0 rounded-full border px-3 py-1 text-sm',
          stage === s ? 'border-roki bg-roki text-on-roki' : 'border-line',
        )}
      >
        {label} <span className="opacity-70">{n}</span>
      </Link>
    )
  }

  return (
    <>
      <PageHeader
        title="Leads"
        subtitle={`${all.length} no funil`}
        actions={
          <Link href={product === 'crm' ? '/leads/novo?produto=crm' : '/leads/novo'} className={buttonClass('default', 'default')}>
            <Plus className="h-4 w-4" /> Novo lead
          </Link>
        }
      />

      {forToday.length > 0 && (
        <section aria-label="Para hoje" className="mb-5">
          <h2 className="mb-2 text-sm font-semibold text-danger">Para hoje ({forToday.length})</h2>
          <div className="grid gap-2 md:grid-cols-2">
            {forToday.map((l) => (
              <LeadRow key={l.id} lead={l} today={today} />
            ))}
          </div>
        </section>
      )}

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <nav aria-label="Filtrar por produto" className="flex gap-2">
          {(
            [
              [null, 'Todos'],
              ['site', 'Sites'],
              ['crm', 'CRM'],
            ] as const
          ).map(([key, label]) => {
            const params = new URLSearchParams()
            if (key) params.set('produto', key)
            if (q) params.set('q', q)
            if (sort !== 'prioridade') params.set('sort', sort)
            return (
              <Link
                key={label}
                href={`/leads${params.size ? `?${params}` : ''}`}
                aria-current={product === key ? 'page' : undefined}
                className={cn(
                  'rounded-full border px-3 py-1 text-sm font-medium',
                  product === key ? 'border-roki bg-roki-soft text-roki' : 'border-line text-ink-muted hover:border-roki hover:text-roki',
                )}
              >
                {label}
              </Link>
            )
          })}
        </nav>
        <SortSelect value={sort} />
      </div>
      <form className="mb-3">
        {stage && <input type="hidden" name="stage" value={stage} />}
        {sort !== 'prioridade' && <input type="hidden" name="sort" value={sort} />}
        {product && <input type="hidden" name="produto" value={product} />}
        <Input name="q" defaultValue={q} placeholder="Buscar por nome, cidade, categoria ou telefone" aria-label="Buscar leads" />
      </form>

      <nav aria-label="Filtrar por estágio" className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {tab(null, 'Todos', filtered.length)}
        {STAGES.map((s) => tab(s, STAGE_LABEL[s], counts[s]))}
      </nav>

      {list.length === 0 ? (
        <p className="py-10 text-center text-sm text-ink-muted">
          Nenhum lead aqui. <Link href="/prospectar" className="underline">Prospectar comércios</Link>
        </p>
      ) : stage ? (
        <div className="grid gap-2 md:grid-cols-2">
          {list.map((l) => (
            <LeadRow key={l.id} lead={l} today={today} />
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-2 md:hidden">
            {list.map((l) => (
              <LeadRow key={l.id} lead={l} today={today} />
            ))}
          </div>
          <div className="hidden gap-3 md:grid md:grid-cols-5">
            {STAGES.map((s) => (
              <div key={s} className="min-w-0">
                <h2 className="mb-2 text-sm font-semibold">
                  {STAGE_LABEL[s]} <span className="text-ink-muted">{counts[s]}</span>
                </h2>
                <div className="space-y-2">
                  {list
                    .filter((l) => l.stage === s)
                    .map((l) => (
                      <LeadRow key={l.id} lead={l} today={today} />
                    ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  )
}
