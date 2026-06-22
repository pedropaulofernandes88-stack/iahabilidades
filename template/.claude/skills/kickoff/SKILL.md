---
name: kickoff
description: Use para constituir o projeto na esteira SDD (greenfield ou brownfield). Conduz a Lean Inception enxuta (visão, personas, jornadas, MVP), preenche a constituição e o roadmap, e — em brownfield — dispara o /mapear. Acione com /kickoff.
---

# Skill: Kickoff (constituir o projeto)

Ponto de partida da esteira. Sai de "pasta vazia/legado" para "contexto base pronto": constituição,
visão, roadmap e o primeiro recorte de MVP. Pare em cada gate para review humano.

## Princípios
- Pergunte em **lotes curtos** com `AskUserQuestion`, defaults "(Recomendado)". Ambiguidade ramificada
  → troque o lote por **`/clarificar`** (uma pergunta por vez).
- *Tools-aware:* se algo de gestão/doc estiver conectado (Jira/Confluence/Notion), ofereça importar
  insumos. Conexão ≠ autorização: confirme conta/workspace antes de ler.
- Nada de inventar contexto de negócio — pergunte ou marque como pendência.

## Fase 0 — Greenfield ou brownfield?
Pergunte. Se **brownfield** (já há código), rode **`/mapear`** primeiro e use o assessment como insumo.

## Fase 1 — Lean Inception (descoberta enxuta)
Conduza, gravando em `docs/product/` (copie de `_templates/`):
1. **Visão** (`vision.md`) — pitch, é/não-é, personas, North Star.
2. **Jornadas** (`journeys.md`) — fluxos por persona, dores e oportunidades.
3. **Features** (`features.md`) — valor × esforço × incerteza.
4. **MVP Canvas** (`mvp-canvas.md`) — recorte mínimo a validar.
Pare a cada artefato para review.

## Fase 2 — Constituição
Reveja `docs/constitution.md` com o time: confirme/edite os artigos (qualidade, segurança, camadas).
Mudou um princípio? Abra um ADR justificando. **A constituição é o piso das specs.**

## Fase 3 — Roadmap
Preencha `docs/product/roadmap.md` (agora/próximo/depois) ligando às features priorizadas.

## Fase 4 — Glossário semente
Extraia os primeiros termos de negócio para `docs/glossary.md` (linguagem ubíqua).

## Fase 5 — Próximos passos
- Atualize `docs/STATE.md` (em andamento, próximo passo).
- Ofereça **`/integracoes`** (conectar ferramentas) e **`/diagramar`** (arquitetura inicial).
- A primeira feature sai por **`/nova-feature`**.
- Se for repo git e o usuário quiser, ofereça um commit do contexto base.
