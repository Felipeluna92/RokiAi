# Prospecção de academias para o CRM — design

Aprovado pelo dono na conversa (2026-11-30).

- Segundo produto: CRM para academias. Prospectar ganha abas "Sites" e "Academias (CRM)".
- Aba CRM (Apify): cidade, quantidade, tipos (Academia, CrossFit, Pilates, Funcional, Lutas) → `searchStringsArray`.
- Nota CRM (0–100): avaliações 30–400 = 35 (10–29: 18, 401–1000: 22, >1000: 10, <10: 5); nota ≥4.5 = 20 (≥4.0: 14, ≥3.5: 6, sem nota: 8); celular 25 / fixo 10; site ou rede social 10; independente 10. Redes/franquias (Smart Fit, Bluefit, Selfit, Bio Ritmo, Panobianco, Curves…) marcadas "Rede", nota limitada a 20 e escondidas por padrão. Ter site não filtra.
- Leads ganham `product` ('site' | 'crm'); filtro por produto na aba Leads; selo "CRM".
- Modelos de WhatsApp ganham `product`; modelos CRM padrão (abordagem e follow-up).
- Decisões do Claude: aba CRM exige a Apify (o Google só faz um termo por busca); `apify_runs.product` guarda o modo para pontuar os resultados certos.
