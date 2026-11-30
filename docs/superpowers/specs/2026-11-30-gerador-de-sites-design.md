# Gerador de sites (prompts de direção de marca) — design

Data: 2026-11-30 · aprovado pelo dono na conversa.

## Por quê
O dono vende sites para comércios locais e quer gerar sites muito profissionais colando um prompt no Claude. O prompt deve ter o formato de um documento de direção de marca (como o design system "Roki Sites"), específico para cada comércio, para o site não sair genérico.

## O que é
Aba **Sites** no RokiAi: escolhe um lead/cliente (preenche nome, categoria, cidade, WhatsApp, nota/avaliações), completa endereço, bairro, horários, serviços e preços, diferenciais, Instagram, se tem fotos, cores da marca (opcional) e uma direção visual (Clássica, Moderna, Aconchegante). Gera um prompt, copia com um toque e salva no histórico.

Botão **Gerar site** no detalhe do lead e do cliente abre o gerador preenchido.

## Abordagens
- **Modelos escritos à mão por família de comércio (escolhida):** sem custo, previsível; cada família tem paleta por direção, seções, voz e tipo schema.org.
- IA dentro do RokiAi para escrever a direção: custo de API e redundante (o dono já cola no Claude).

## O prompt (seções)
1. Contexto e objetivo · 2. Essência (promessa, personalidade) · 3. Voz (escreva/evite) · 4. Direção visual (paleta hex + uso, par de fontes Google, cantos, fotos, ícones) · 5. Estrutura da página (seções em ordem) · 6. Dados reais (o que faltar: omitir a seção, nunca inventar) · 7. Técnica (um único index.html, CSS próprio, mobile-first, SEO local, JSON-LD schema.org do tipo certo, Open Graph, botão fixo de WhatsApp com mensagem pronta, mapa, acessibilidade, desempenho) · 8. Checklist anti "cara de IA" · 9. Entrega.

## Decisões do Claude
- Famílias: barbearia, beleza, saúde, alimentação, doces/café, pet, automotivo, fitness, profissional, varejo, genérico (por palavra-chave da categoria).
- Assinatura "Site por Roki Sites" no rodapé, ligada por padrão (desligável).
- Histórico salvo em `site_prompts` (RLS por dono).
- Contraste: cada paleta com texto ≥ 4.5:1 sobre o fundo (testado).
