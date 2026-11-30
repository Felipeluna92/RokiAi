import { DIRECTIONS, familyFor, schemaTypeFor, type DirectionKey } from './families'

export type SiteInput = {
  name: string
  category: string
  city: string
  neighborhood: string
  address: string
  phone: string | null // 55DDDNÚMERO
  hours: string
  services: string // uma linha por item
  differentials: string // uma linha por item
  instagram: string
  rating: number | null
  ratingsCount: number | null
  hasPhotos: boolean
  brandColors: string
  direction: DirectionKey
  credit: boolean
}

const lines = (s: string) =>
  s
    .split('\n')
    .map((l) => l.trim().replace(/^[-•*]\s*/, ''))
    .filter(Boolean)

const fmtRating = (r: number) => r.toFixed(1).replace('.', ',')

/** Monta o prompt de site no formato de documento de direção de marca. */
export function buildSitePrompt(i: SiteInput): string {
  const fam = familyFor(i.category)
  const dir = DIRECTIONS.find((d) => d.key === i.direction) ?? DIRECTIONS[0]
  const pal = fam.palettes[dir.key]
  const name = i.name.trim()
  const city = i.city.trim()
  const place = [i.neighborhood.trim(), city].filter(Boolean).join(', ')
  const waText = fam.waMessage.replace('{nome}', name)
  const wa = i.phone ? `https://wa.me/${i.phone}?text=${encodeURIComponent(waText)}` : null
  const services = lines(i.services)
  const diffs = lines(i.differentials)
  const hasRating = i.rating != null && i.ratingsCount != null && i.ratingsCount > 0
  const social = hasRating ? `${fmtRating(i.rating!)} estrelas com ${i.ratingsCount} avaliações` : null
  const [locality, region] = city.split(',').map((x) => x.trim())
  const insta = i.instagram.trim()
  const instaUrl = insta ? (insta.startsWith('http') ? insta : `https://instagram.com/${insta.replace(/^@/, '')}`) : null

  const schema = {
    '@context': 'https://schema.org',
    '@type': schemaTypeFor(i.category),
    name,
    ...(i.address.trim() ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: i.address.trim(),
            ...(locality ? { addressLocality: locality } : {}),
            ...(region ? { addressRegion: region } : {}),
            addressCountry: 'BR',
          },
        } : {}),
    ...(i.phone ? { telephone: `+${i.phone}` } : {}),
    ...(hasRating ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: i.rating, reviewCount: i.ratingsCount } } : {}),
    ...(instaUrl ? { sameAs: [instaUrl] } : {}),
  }

  const out: string[] = []
  const h = (t: string) => out.push('', `## ${t}`, '')
  const p = (...t: string[]) => out.push(...t)

  p(`# Site de ${name} — direção de marca e briefing`, '')
  p(
    `Você é um designer e desenvolvedor sênior de sites para negócios locais. Crie um site de uma página, extremamente profissional, para **${name}** (${(i.category.trim() || fam.label).toLowerCase()}${place ? ` · ${place}` : ''}). Siga este documento como a direção de marca do projeto: cada decisão visual e cada texto devem vir daqui.`,
  )

  h('Contexto e objetivo')
  p(
    `- **Negócio:** ${name} — ${i.category.trim() || fam.label}${place ? `, ${place}` : ''}.`,
    `- **Para quem é o site:** ${fam.audience}.`,
    `- **Objetivo único:** fazer quem chegou pelo Google entender em 5 segundos o que ${name} faz e tocar em **"${fam.cta}"**. Toda seção empurra para esse botão.`,
    ...(social ? [`- **Prova social:** ${social} no Google. Use isso perto do topo.`] : []),
  )

  h('Essência')
  p(`- **Promessa:** ${fam.promise}`, `- **Personalidade:** ${fam.personality}.`, `- **Direção visual:** ${dir.name} — ${dir.mood}.`)

  h('Voz e escrita')
  p(
    '- Fale com o cliente por **você**. Frases curtas, palavras do dia a dia, números concretos (preço, prazo, horário).',
    '- Diga o resultado para o cliente, não adjetivos sobre o negócio. Sem emoji, sem exclamação em série, sem "incrível", "único", "excelência".',
    '- Títulos em frase normal (só a primeira letra maiúscula).',
    '',
    '| Escreva assim | Evite |',
    '| --- | --- |',
    ...fam.voice.write.map((w, k) => `| ${w} | ${fam.voice.avoid[k] ?? ''} |`),
  )

  h('Direção visual')
  if (i.brandColors.trim())
    p(`- **Cores da marca do cliente (prioridade):** ${i.brandColors.trim()}. Monte a paleta a partir delas, mantendo os papéis abaixo e o contraste mínimo.`)
  p(
    `- **Paleta${i.brandColors.trim() ? ' de referência' : ''}** (use como variáveis CSS):`,
    `  - \`--bg: ${pal.bg}\` — fundo da página`,
    `  - \`--surface: ${pal.surface}\` — cartões e blocos`,
    `  - \`--text: ${pal.text}\` — texto principal`,
    `  - \`--muted: ${pal.muted}\` — texto secundário`,
    `  - \`--accent: ${pal.accent}\` — botões, links e destaques (é a ÚNICA cor de ação)`,
    `  - \`--on-accent: ${pal.onAccent}\` — texto sobre o acento`,
    `- Proporção: ~70% fundo e superfícies, ~20% texto, ~10% acento. Contraste mínimo 4.5:1 para texto.`,
    `- **Tipografia (Google Fonts):** títulos em **${dir.display}**, texto em **${dir.body}**. Escala fluida com \`clamp()\`; título de abertura grande e confiante.`,
    `- **Cantos:** ${dir.radius} em botões e cartões. **Detalhes:** ${dir.details}.`,
    `- **Ícones:** Lucide (SVG inline, traço), na cor \`--muted\` ou \`--accent\`.`,
    `- **Fotos:** ${fam.photos}.${i.hasPhotos ? ' O cliente tem fotos: deixe os espaços com `<img>` apontando para `fotos/nome-descritivo.jpg` e um comentário dizendo qual foto vai em cada lugar.' : ' O cliente ainda não tem fotos: use blocos de cor da paleta com uma textura sutil ou ícone grande no lugar, nunca imagens de banco nem fotos geradas.'}`,
  )

  h('Estrutura da página')
  fam.sections.forEach((s, k) => p(`${k + 1}. **${s.title}** — ${s.content}`))
  p(
    `${fam.sections.length + 1}. **Rodapé** — nome, endereço, WhatsApp${instaUrl ? ', Instagram' : ''}, horários${i.credit ? ' e a assinatura discreta "Site por Roki Sites"' : ''}.`,
    '',
    'Omita qualquer seção cujos dados não foram informados abaixo, em vez de preencher com texto genérico.',
  )

  h('Dados do negócio')
  p(
    `- Nome: ${name}`,
    `- Categoria: ${i.category.trim() || fam.label}`,
    `- Cidade: ${city || 'não informada'}${i.neighborhood.trim() ? ` · Bairro: ${i.neighborhood.trim()}` : ''}`,
    `- Endereço: ${i.address.trim() || 'não informado — omita o endereço e o mapa'}`,
    `- WhatsApp: ${wa ? `${wa}` : 'não informado — use o placeholder [WHATSAPP] em todos os botões'}`,
    `- Horários: ${i.hours.trim() || 'não informados — omita a seção de horários'}`,
    `- Instagram: ${instaUrl ? `${insta} (${instaUrl})` : 'não informado — omita'}`,
    `- Avaliações no Google: ${social ?? 'não informadas — omita a seção de avaliações'}`,
  )
  p(services.length ? ['- Serviços e preços:', ...services.map((s) => `  - ${s}`)].join('\n') : '- Serviços e preços: não informados — liste os serviços típicos de ' + fam.label.toLowerCase() + ' SEM preço e marque com placeholders [CONFIRMAR]')
  p(diffs.length ? ['- Diferenciais:', ...diffs.map((s) => `  - ${s}`)].join('\n') : '- Diferenciais: não informados — omita a seção de diferenciais')
  p('', '**Nunca invente** preços, depoimentos, prêmios, anos de mercado, números de clientes ou registros profissionais. O que faltar vira placeholders entre colchetes, ex.: [CONFIRMAR].')

  h('Requisitos técnicos')
  p(
    '- Um único arquivo `index.html` com CSS próprio no `<style>` (sem frameworks, sem dependências além do Google Fonts) e JavaScript mínimo, só se necessário.',
    '- Mobile-first: perfeito em 375px; nada de rolagem horizontal; alvos de toque ≥ 44px.',
    `- Botão fixo de WhatsApp no canto inferior direito em todas as telas, com o texto "${fam.cta}" no desktop e só o ícone no celular, apontando para o link acima.`,
    `- SEO local: \`<title>\` "${name} | ${(i.category.trim() || fam.label)}${city ? ` em ${city.split(',')[0]}` : ''}", meta description de até 155 caracteres com cidade e serviço principal, \`lang="pt-BR"\`, um único \`<h1>\`, headings em ordem.`,
    '- Dados estruturados no `<head>`:',
    '```json',
    JSON.stringify(schema, null, 2),
    '```',
    '- Open Graph (título, descrição, imagem) e favicon em SVG com a inicial do negócio na cor do acento.',
    i.address.trim() ? `- Mapa: \`<iframe>\` do Google Maps com \`loading="lazy"\` para "${i.address.trim()}${city ? `, ${city}` : ''}" e botão "Como chegar".` : '- Sem endereço: não inclua mapa.',
    '- Acessibilidade: contraste ≥ 4.5:1, foco visível, `alt` descritivo em todas as imagens, navegação por teclado.',
    '- Desempenho: imagens com `loading="lazy"` e dimensões definidas, fontes com `display=swap`, nada de bibliotecas pesadas.',
  )

  h('Checklist de qualidade')
  p(
    '- [ ] Parece feito por um estúdio, não por um gerador: hierarquia clara, respiro generoso, alinhamentos consistentes.',
    '- [ ] Sem degradê azul-roxo, sem neon, sem emoji, sem ícones 3D, sem cartões com borda colorida à esquerda.',
    '- [ ] Nenhum "lorem ipsum" nem texto genérico; todo texto fala deste negócio.',
    '- [ ] O botão de WhatsApp aparece na primeira tela e no final.',
    '- [ ] Funciona e fica bonito no celular antes do desktop.',
  )

  h('Entrega')
  p(
    '1. O arquivo `index.html` completo, pronto para publicar (Vercel ou qualquer hospedagem estática).',
    '2. Logo abaixo, uma lista curta do que o dono precisa enviar ou confirmar (fotos, preços, placeholders marcados).',
  )
  return out.join('\n')
}
