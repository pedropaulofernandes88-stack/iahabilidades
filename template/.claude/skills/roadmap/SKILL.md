---
name: roadmap
description: Use para construir ou revisar o roadmap (agora/próximo/depois) ligado às features priorizadas, refletindo valor, esforço e incerteza. Escreve em docs/product/roadmap.md. Acione com /roadmap.
---

# Skill: Roadmap

Mantém o roadmap como um **mapa de ondas**, não um calendário fixo. Liga prioridade a evidência
(valor × esforço × incerteza), não a opinião.

## Princípios
- Sequencie por **maior valor / menor esforço**; ataque a **incerteza alta cedo** (spike/`/clarificar`).
- O roadmap é `alwaysApply: true` (contexto base) — mantenha-o curto e atual.

## Fase 1 — Insumos
Leia `docs/product/features.md` (quadro priorizado) e o `STATE.md`. Se Jira/Linear estiver conectado,
ofereça cruzar com épicos.

## Fase 2 — Revisar ondas
Atualize `docs/product/roadmap.md`:
- **Agora** — em execução / próxima feature (liga a `specs/NNNN-*`).
- **Próximo** — fila priorizada.
- **Depois** — direção, sem compromisso.
- **Fora de escopo** — o que decidimos não fazer agora (vincula expectativas).

## Fase 3 — Fechar
Aponte a próxima feature a abrir por `/nova-feature`. Atualize `STATE.md` (próximo passo).
