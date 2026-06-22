---
name: mapear
description: Use para mapear um codebase existente (brownfield) e gerar um assessment — estado atual, camadas, riscos, dívidas e pontos de entrada. Alimenta o /kickoff e o design das primeiras features. Acione com /mapear.
---

# Skill: Mapear (assessment de brownfield)

Tira uma fotografia honesta do código que já existe, para decidir por onde mexer com segurança.
Não refatora nada — só observa e registra.

## Princípios
- **Delegue a varredura** a um subagente de exploração (contexto isolado): ele lê amostras e devolve
  conclusões, não dumps. Reserve a janela para a síntese.
- Não invente: se não achou como algo funciona, marque "a confirmar" em vez de chutar.

## Fase 1 — Inventário
Stack, gerenciador de pacotes, comandos de build/test, tamanho (arquivos/LOC), entrypoints.

## Fase 2 — Camadas e fronteiras
Identifique as camadas reais (mesmo que não sigam DDD) e candidatos a bounded context. Avalie a saúde
de cada módulo (🟢🟡🔴).

## Fase 3 — Riscos e dívidas
Liste dívidas técnicas, acoplamentos perigosos, ausência de testes, segredos no repo. Impacto × esforço.

## Fase 4 — Registrar
Materialize `docs/architecture/assessment.md` de `_templates/assessment.template.md`. Atualize
`docs/architecture/overview.md` e proponha termos para o `docs/glossary.md`.

## Fase 5 — Recomendar sequência
Sugira por onde começar (menor risco, maior aprendizado) e quais features virar `specs/` primeiro.
Atualize `docs/STATE.md`. Volte para `/kickoff` se ele chamou esta skill.
