---
name: nova-feature
description: Use para abrir uma nova feature no padrão SDD. Decide o tier (trivial/pequeno/arquitetural), cria specs/NNNN-<nome>/ com os templates certos, conduz o preenchimento de cima pra baixo pelos gates (product → design → domain → spec → tasks) e, com MCP de gestão conectado, importa a story e cria as issues. Acione com /nova-feature.
---

# Skill: Nova feature (loop SDD)

Abre e conduz uma feature pela esteira do `README.md`. A **spec é o contrato**; preencha na ordem dos
gates e **pare em cada um para review**. Siga as convenções do `CLAUDE.md` e o piso da `constitution.md`.

## Princípios
- **Pergunte em lotes curtos** com `AskUserQuestion`, defaults "(Recomendado)". Ambiguidade **profunda e
  ramificada** (uma decisão depende da outra) → troque o lote pela **sabatina**: rode **`/clarificar`**
  (uma pergunta por vez) e volte com o entendimento fechado. Crítico nos gates de **design** e **spec**.
- **Não delegue a `spec.md`** — os critérios de aceite são o contrato; o usuário valida.
- Ações outward-facing (criar issue, publicar) → **confirme antes**.
- *Tools-aware:* só use um MCP presente na sessão (`mcp__<servidor>__*`); senão siga e registre pendência.
- **Trava de conexão:** MCP ativo não autoriza uso. Confirme conta/workspace antes de ler a story e
  reconfirme antes de **criar issues** (escrever na conta errada vaza dado). Use a conexão validada no `/kickoff`.

## Fase 1 — Identidade da feature
1. Próximo número: maior `NNNN` em `specs/` + 1, 4 dígitos (ex.: `0002`).
2. Nome curto em kebab-case → pasta `specs/NNNN-<nome>/`.
3. **(tools-aware) Importar contexto:** se Jira/Linear conectado, pergunte se há story/épico; leia e
   semeie `product.md`, guardando a chave na frontmatter (`jira: PROJ-123`). Confluence/Notion → puxe
   páginas relacionadas. Nada conectado e o usuário quer insumo → ofereça `/integracoes` (neutro).

## Fase 2 — Decidir o tier
Gate: **"isso introduz decisão difícil de reverter ou nova fronteira de domínio?"**

| Resposta | Tier | Artefatos |
|---|---|---|
| Não, trivial (≤3 arquivos) | **Trivial** | só o PR — ou `specs/quick/NNN-slug/` (TASK + SUMMARY) p/ rastro |
| Não, feature isolada | **Pequeno** | `spec.md` + `tasks.md` |
| Sim | **Arquitetural** | `product.md` + `design.md` + `domain.md` + `spec.md` + `tasks.md` |

Na dúvida, **promova de tier** (é barato). Copie os templates de `specs/_templates/`.

## Fase 3 — Preencher de cima pra baixo (pelos gates)
Rascunhe a partir do template e **pare no gate para review**:

1. **`product.md`** (arquitetural) — problema, para quem, métrica, goals/non-goals.
2. **`design.md`** (arquitetural) — solução + os 5 eixos + alternativas/trade-offs/riscos. Decisão
   difícil de reverter → ADR. Interface central e ainda incerta? **Projete duas vezes** (Ousterhout):
   ver [DESIGN-IT-TWICE.md](DESIGN-IT-TWICE.md) — gere 2–3 desenhos radicalmente diferentes e compare
   por profundidade/localidade antes de fixar. Trade-offs entrelaçados → `/clarificar`.
3. **`domain.md`** (arquitetural) — bounded context, linguagem ubíqua, agregados, eventos. Atualize
   `docs/glossary.md` e `docs/architecture/context-map.md` se surgirem termos/fronteiras.
4. **`spec.md`** (sempre) — AC em Given/When/Then com ids `AC-N`, casos de borda, fora de escopo.
   Gate **Definition of Ready**: cada AC é testável e não-ambíguo? Algum "como deveria se comportar
   quando…" em aberto → **`/clarificar`** antes de gravar. Regra multi-fator (flags, estados) → use a
   **Matriz de decisão** do template (cada linha vira teste).
5. **`tasks.md`** (sempre) — decomponha; **cada task aponta os `AC-N` que cobre** + plano de teste.

## Fase 4 — Quebra de tasks e tracking
1. Preencha a tabela de `tasks.md` (task → cobre AC → depende de → status).
2. **(tools-aware) Criar issues:** Jira/Linear conectado → ofereça uma issue por task (confirme antes).
   Escrita é uma via (repo → ferramenta); grave o mapeamento `task # ↔ issue key`. Sem MCP → coluna à mão.

## Fase 5 — Pronto para implementar
- Cheque o **Definition of Ready** (`README.md`): AC testáveis, non-goals, termos no glossário, e —
  arquitetural — `design.md` aprovado.
- Rode **`/rastrear`**: todo AC tem task (sem órfãos) antes de codar.
- Resuma com links clicáveis. Implemente respeitando a regra de camadas (`src/README.md`) em **fatias
  verticais** — um teste por AC, nomeando o id (`[AC-N]`); ver `docs/engineering/TESTING.md`.

## Fase 6 — Validação (UAT)
Após implementar (pode ser outra sessão), rode **`/validar`**: gates de `TESTING.md`, mapa `AC-N → teste`,
resolve `SPEC_DEVIATION`, checa o Definition of Done, atualiza `STATE.md`. Pause com `/handoff`.
