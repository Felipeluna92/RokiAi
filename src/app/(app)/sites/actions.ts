'use server'
import { revalidatePath } from 'next/cache'
import { requireUser } from '@/lib/auth'
import { buildSitePrompt, type SiteInput } from '@/lib/sitegen/prompt'

/** Gera no servidor (mesma função do navegador) e salva no histórico. */
export async function saveSitePromptAction(input: SiteInput, refs: { leadId?: string | null; clientId?: string | null }) {
  const { supabase } = await requireUser()
  if (!input.name?.trim()) return { error: 'Informe o nome do negócio.' }
  const prompt = buildSitePrompt(input)
  const { error } = await supabase.from('site_prompts').insert({
    lead_id: refs.leadId || null,
    client_id: refs.clientId || null,
    business_name: input.name.trim().slice(0, 200),
    direction: input.direction,
    input,
    prompt,
  })
  if (error) return { error: 'Não foi possível salvar no histórico.' }
  revalidatePath('/sites')
  return { ok: true }
}

export async function deleteSitePromptAction(id: string) {
  const { supabase } = await requireUser()
  await supabase.from('site_prompts').delete().eq('id', id)
  revalidatePath('/sites')
}
