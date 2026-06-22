---
name: diagramar
description: Use para desenhar/atualizar a arquitetura de alto nível em Mermaid (contexto, contêineres, fluxos) coerente com src/ e com o context-map. Escreve em docs/architecture/diagrams.md e overview.md. Acione com /diagramar.
---

# Skill: Diagramar (arquitetura em Mermaid)

Produz diagramas que **explicam** o sistema e ficam **coerentes** com o código e as fronteiras de
domínio. Diagrama que mente é pior que nenhum — mantenha-o vivo.

## Princípios
- Comece pelo nível de **contexto** (caixa-preta), depois desça para **contêineres/componentes** só se
  agregar. Não desenhe detalhe que o código já documenta melhor.
- Todo bloco ```mermaid``` é validado na CI (`scripts/validate-mermaid.mjs`) — evite setas quebradas
  e tipos desconhecidos.

## Fase 1 — Escopo
Pergunte o que precisa ser comunicado (onboarding? decisão? integração nova?). Isso define o nível.

## Fase 2 — Desenhar
Escreva os diagramas em `docs/architecture/diagrams.md`:
- **Contexto:** usuários + sistema + serviços externos.
- **Contêineres:** alinhe às camadas de `src/` (`interfaces → application → domain ← infrastructure`).
- **Context map:** se houver fronteiras de domínio, atualize `docs/architecture/context-map.md`.

## Fase 3 — Coerência
Cruze com `src/README.md` e `overview.md`. Divergiu? Corrija o diagrama ou sinalize que o código mudou.

## Fase 4 — Validar
Rode `node scripts/validate-mermaid.mjs`. Atualize `overview.md` com links para os diagramas novos.
