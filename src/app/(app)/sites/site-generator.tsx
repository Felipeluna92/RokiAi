'use client'
import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Copy, Sparkles, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardTitle } from '@/components/ui/card'
import { Input, Label, Textarea } from '@/components/ui/input'
import { CATEGORIES } from '@/lib/prospect/categories'
import { DIRECTIONS, familyFor, type DirectionKey } from '@/lib/sitegen/families'
import { buildSitePrompt, type SiteInput } from '@/lib/sitegen/prompt'
import { normalizePhone } from '@/lib/prospect/phone'
import { formatPhoneDigits } from '@/lib/format'
import { deleteSitePromptAction, saveSitePromptAction } from './actions'

export type HistoryItem = { id: string; business_name: string; direction: DirectionKey; prompt: string; created_at: string }

const dt = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo' })

async function copyText(text: string, fallback?: HTMLTextAreaElement | null) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    if (!fallback) return false
    fallback.select()
    return document.execCommand('copy')
  }
}

export function SiteGenerator({
  prefill,
  leadId,
  clientId,
  history,
}: {
  prefill: Partial<SiteInput>
  leadId: string | null
  clientId: string | null
  history: HistoryItem[]
}) {
  const router = useRouter()
  const [f, setF] = useState({
    name: prefill.name ?? '',
    category: prefill.category ?? '',
    city: prefill.city ?? '',
    neighborhood: '',
    address: '',
    phone: prefill.phone ? formatPhoneDigits(prefill.phone) : '',
    hours: '',
    services: '',
    differentials: '',
    instagram: '',
    brandColors: '',
    hasPhotos: false,
    credit: true,
    direction: 'classica' as DirectionKey,
  })
  const [prompt, setPrompt] = useState('')
  const [pending, start] = useTransition()
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })
  const fam = familyFor(f.category)

  function generate(e: React.FormEvent) {
    e.preventDefault()
    const input: SiteInput = {
      ...f,
      phone: normalizePhone(f.phone)?.digits ?? null,
      rating: prefill.rating ?? null,
      ratingsCount: prefill.ratingsCount ?? null,
    }
    const text = buildSitePrompt(input)
    setPrompt(text)
    start(async () => {
      const r = await saveSitePromptAction(input, { leadId, clientId })
      if (r?.error) toast.error(r.error)
      router.refresh()
    })
    setTimeout(() => document.getElementById('prompt-out')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  async function copy() {
    const ok = await copyText(prompt, document.getElementById('prompt-out') as HTMLTextAreaElement)
    if (ok) toast.success('Prompt copiado. Cole aqui no Claude para gerar o site.')
    else toast.error('Não foi possível copiar. Selecione o texto e copie manualmente.')
  }

  return (
    <div className="space-y-4">
      <Card>
        <form onSubmit={generate} className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="sg-name">Nome do negócio</Label>
            <Input id="sg-name" value={f.name} onChange={set('name')} required />
          </div>
          <div>
            <Label htmlFor="sg-category">Categoria</Label>
            <Input id="sg-category" list="sg-categories" value={f.category} onChange={set('category')} placeholder="Ex.: Barbearia" />
            <datalist id="sg-categories">
              {CATEGORIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
            <p className="mt-1 text-xs text-zinc-500">Modelo usado: {fam.label}</p>
          </div>
          <div>
            <Label htmlFor="sg-city">Cidade</Label>
            <Input id="sg-city" value={f.city} onChange={set('city')} placeholder="Piracicaba, SP" />
          </div>
          <div>
            <Label htmlFor="sg-neighborhood">Bairro</Label>
            <Input id="sg-neighborhood" value={f.neighborhood} onChange={set('neighborhood')} />
          </div>
          <div>
            <Label htmlFor="sg-address">Endereço</Label>
            <Input id="sg-address" value={f.address} onChange={set('address')} placeholder="Rua, número" />
          </div>
          <div>
            <Label htmlFor="sg-phone">WhatsApp do negócio</Label>
            <Input id="sg-phone" inputMode="tel" value={f.phone} onChange={set('phone')} />
          </div>
          <div>
            <Label htmlFor="sg-hours">Horários</Label>
            <Input id="sg-hours" value={f.hours} onChange={set('hours')} placeholder="Seg a sex 9h–19h · Sáb 8h–14h" />
          </div>
          <div>
            <Label htmlFor="sg-instagram">Instagram</Label>
            <Input id="sg-instagram" value={f.instagram} onChange={set('instagram')} placeholder="@perfil" />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="sg-services">Serviços e preços</Label>
            <Textarea id="sg-services" rows={4} value={f.services} onChange={set('services')} placeholder={'Um por linha. Ex.:\nCorte - R$ 40\nBarba - R$ 30'} />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="sg-diffs">Diferenciais</Label>
            <Textarea id="sg-diffs" rows={3} value={f.differentials} onChange={set('differentials')} placeholder={'Um por linha. Ex.:\nAtendimento com hora marcada\nEstacionamento próprio'} />
          </div>
          <div>
            <Label htmlFor="sg-colors">Cores da marca do cliente (opcional)</Label>
            <Input id="sg-colors" value={f.brandColors} onChange={set('brandColors')} placeholder="Ex.: vinho e dourado, ou #8a1c2b" />
          </div>
          <div className="flex flex-col justify-end gap-2 text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={f.hasPhotos} onChange={(e) => setF({ ...f, hasPhotos: e.target.checked })} /> O cliente tem fotos próprias
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={f.credit} onChange={(e) => setF({ ...f, credit: e.target.checked })} /> Assinatura “Site por Roki Sites” no rodapé
            </label>
          </div>
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 text-sm font-medium">Direção visual</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {DIRECTIONS.map((d) => {
                const pal = fam.palettes[d.key]
                return (
                  <label
                    key={d.key}
                    className={`flex cursor-pointer flex-col gap-2 rounded-lg border p-3 text-sm ${f.direction === d.key ? 'border-zinc-900 ring-1 ring-zinc-900 dark:border-white dark:ring-white' : 'border-zinc-200 dark:border-zinc-700'}`}
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <input type="radio" name="direction" value={d.key} checked={f.direction === d.key} onChange={() => setF({ ...f, direction: d.key })} />
                      {d.name}
                    </span>
                    <span className="flex gap-1" aria-hidden>
                      {[pal.bg, pal.text, pal.accent, pal.muted].map((c) => (
                        <span key={c} className="h-5 w-5 rounded border border-zinc-200 dark:border-zinc-700" style={{ background: c }} />
                      ))}
                    </span>
                    <span className="text-xs text-zinc-500">
                      {d.display} + {d.body}
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>
          <div className="sm:col-span-2">
            <Button type="submit" disabled={pending}>
              <Sparkles className="h-4 w-4" /> Gerar prompt
            </Button>
          </div>
        </form>
      </Card>

      {prompt && (
        <Card className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>Prompt pronto</CardTitle>
            <Button onClick={copy}>
              <Copy className="h-4 w-4" /> Copiar prompt
            </Button>
          </div>
          <p className="text-sm text-zinc-500">Copie e cole numa conversa com o Claude. Ele devolve o arquivo do site e a lista do que falta confirmar com o cliente.</p>
          <Textarea id="prompt-out" aria-label="Prompt gerado" readOnly rows={16} value={prompt} className="font-mono text-xs" />
        </Card>
      )}

      <Card data-testid="site-prompt-history">
        <CardTitle className="mb-2">Histórico</CardTitle>
        {history.length === 0 ? (
          <p className="py-4 text-sm text-zinc-500">Nenhum prompt gerado ainda.</p>
        ) : (
          <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {history.map((h) => (
              <li key={h.id} className="flex flex-wrap items-center gap-2 py-2 text-sm">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{h.business_name}</p>
                  <p className="text-xs text-zinc-500">
                    {DIRECTIONS.find((d) => d.key === h.direction)?.name ?? h.direction} · {dt.format(new Date(h.created_at))}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    const ok = await copyText(h.prompt)
                    toast[ok ? 'success' : 'error'](ok ? 'Prompt copiado' : 'Não foi possível copiar')
                  }}
                >
                  <Copy className="h-4 w-4" /> Copiar
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  aria-label={`Excluir prompt de ${h.business_name}`}
                  onClick={async () => {
                    if (!confirm('Excluir este prompt do histórico?')) return
                    await deleteSitePromptAction(h.id)
                    router.refresh()
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
