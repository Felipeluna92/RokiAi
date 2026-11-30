import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { cn } from '@/lib/utils'
import { requireUser } from '@/lib/auth'
import { minutesAgoISO, monthKey, todayInSaoPaulo } from '@/lib/format'
import { currentProvider } from './actions'
import { ProspectClient } from './prospect-client'

export const metadata = { title: 'Prospectar · RokiAi' }

export default async function ProspectarPage({ searchParams }: PageProps<'/prospectar'>) {
  const sp = await searchParams
  const mode = sp.modo === 'crm' ? 'crm' : 'site'
  const { supabase } = await requireUser()
  const month = monthKey(todayInSaoPaulo())
  const since = minutesAgoISO(20)
  const [provider, { data: settings }, { data: usage }, { data: runs }, { data: running }] = await Promise.all([
    currentProvider(),
    supabase.from('settings').select('google_price_per_request, google_monthly_alert, apify_monthly_alert_usd').maybeSingle(),
    supabase.from('api_usage').select('requests').eq('month', month).maybeSingle(),
    supabase.from('apify_runs').select('cost_usd, scraped').gte('created_at', `${month}-01T03:00:00Z`),
    supabase
      .from('apify_runs')
      .select('run_id')
      .eq('status', 'running')
      .eq('product', mode)
      .gte('created_at', since)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
  ])
  const apifyCost = (runs ?? []).reduce((s, r) => s + Number(r.cost_usd ?? 0), 0)
  return (
    <>
      <PageHeader
        title="Prospectar"
        subtitle={mode === 'crm' ? 'Academias de bairro com potencial para o CRM' : 'Encontre comércios sem site no Google Maps'}
      />
      <nav aria-label="Produto" className="mb-4 flex gap-2">
        {(
          [
            ['site', 'Sites', '/prospectar'],
            ['crm', 'Academias (CRM)', '/prospectar?modo=crm'],
          ] as const
        ).map(([key, label, href]) => (
          <Link
            key={key}
            href={href}
            aria-current={mode === key ? 'page' : undefined}
            className={cn(
              'rounded-full border px-4 py-1.5 text-sm font-medium',
              mode === key ? 'border-roki bg-roki text-on-roki' : 'border-line text-ink-muted hover:border-roki hover:text-roki',
            )}
          >
            {label}
          </Link>
        ))}
      </nav>
      <ProspectClient
        key={mode}
        mode={mode}
        provider={provider}
        initialUsage={usage?.requests ?? 0}
        alertAt={settings?.google_monthly_alert ?? 1000}
        pricePerRequest={Number(settings?.google_price_per_request ?? 0.035)}
        apifyMonthCost={apifyCost}
        apifyAlertUsd={Number(settings?.apify_monthly_alert_usd ?? 4.5)}
        runningRunId={running?.run_id ?? null}
      />
    </>
  )
}
