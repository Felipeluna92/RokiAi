import { PageHeader } from '@/components/page-header'
import { requireUser } from '@/lib/auth'
import type { SiteInput } from '@/lib/sitegen/prompt'
import { SiteGenerator, type HistoryItem } from './site-generator'

export const metadata = { title: 'Gerador de sites · RokiAi' }

export default async function SitesPage({ searchParams }: PageProps<'/sites'>) {
  const sp = await searchParams
  const leadId = typeof sp.lead === 'string' ? sp.lead : null
  const clientId = typeof sp.client === 'string' ? sp.client : null
  const { supabase } = await requireUser()

  const prefill: Partial<SiteInput> = {}
  let linkedLead: string | null = leadId
  if (clientId) {
    const { data: c } = await supabase.from('clients').select('company, phone, city, lead_id').eq('id', clientId).maybeSingle()
    if (c) {
      Object.assign(prefill, { name: c.company, phone: c.phone, city: c.city ?? '' })
      linkedLead = c.lead_id
    }
  }
  if (linkedLead) {
    const { data: l } = await supabase.from('leads').select('name, phone, city, category, rating, ratings_count').eq('id', linkedLead).maybeSingle()
    if (l)
      Object.assign(prefill, {
        name: prefill.name ?? l.name,
        phone: prefill.phone ?? l.phone,
        city: prefill.city || l.city || '',
        category: l.category ?? '',
        rating: l.rating != null ? Number(l.rating) : null,
        ratingsCount: l.ratings_count,
      })
  }

  const { data: history } = await supabase
    .from('site_prompts')
    .select('id, business_name, direction, prompt, created_at, lead_id, client_id')
    .order('created_at', { ascending: false })
    .limit(20)

  return (
    <>
      <PageHeader title="Gerador de sites" subtitle="Monte o prompt, cole no Claude e receba um site pronto" />
      <SiteGenerator
        key={`${leadId ?? ''}-${clientId ?? ''}`}
        prefill={prefill}
        leadId={linkedLead}
        clientId={clientId}
        history={(history ?? []) as HistoryItem[]}
      />
    </>
  )
}
