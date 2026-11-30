# Gerador de sites — plano

Spec: docs/superpowers/specs/2026-11-30-gerador-de-sites-design.md

1. `src/lib/sitegen/families.ts` — `familyFor(category)`, famílias com paletas por direção, seções, voz, schema type. Testes: mapeamento de categorias; contraste ≥ 4.5:1 de `text` sobre `bg` em todas as paletas.
2. `src/lib/sitegen/prompt.ts` — `buildSitePrompt(input)`. Testes: nome/cidade/link wa.me/hex da direção/schema; campos ausentes viram "omitir"; assinatura opcional; nota/avaliações como prova social.
3. Migração `site_prompts` + ação `saveSitePromptAction`.
4. Página `/sites` (formulário, prévia, copiar, histórico) + item no menu + botão "Gerar site" no lead e no cliente. E2E: do lead ao prompt copiado e salvo no histórico.
