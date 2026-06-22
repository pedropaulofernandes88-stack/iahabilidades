---
name: camada-agentica
description: Use para definir a camada agêntica do projeto — quando delegar, quais subagentes existem, contratos de report-back, novas skills e quais MCPs cada um consome. Escreve em docs/engineering/agentic-layer.md e cria subagentes/skills a partir dos _templates. Acione com /camada-agentica.
---

# Skill: Camada agêntica

Desenha como o trabalho se divide entre o agente principal e **subagentes de contexto isolado**, para
manter a janela enxuta e o trabalho rastreável.

## Princípios
- Delegue **pesquisa ampla** e **tasks `[P]`** a subagentes; eles devolvem report-back estruturado.
- Todo subagente tem contrato claro de **recebe/faz/devolve/não-faz** (ver template).
- Regras de MCP valem aqui também: conexão ≠ autorização (ver `/integracoes`).

## Fase 1 — Mapear necessidades
Onde o contexto estoura ou onde há paralelismo? Liste os papéis úteis (ex.: `domain-modeler`,
`spec-reviewer`, explorador de codebase).

## Fase 2 — Definir subagentes
Para cada papel, crie a partir de `docs/engineering/_templates/subagent.template.md` e registre na
tabela de `docs/engineering/agentic-layer.md` (papel, input, output, MCPs).

## Fase 3 — Novas skills (se preciso)
Fluxo repetível vira skill: use `docs/engineering/_templates/skill.template.md`. Mantenha o dialeto de
frontmatter das skills (`name`+`description`, sem `alwaysApply`).

## Fase 4 — Regras de delegação
Documente quando o principal **deve** delegar (orçamento de contexto, paralelismo) e o formato do
report-back. Atualize `STATE.md`.
