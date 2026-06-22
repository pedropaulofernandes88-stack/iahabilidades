---
name: agentic-layer
description: Regras da camada agêntica — quais subagentes existem, quando delegar, contratos de report-back e MCPs que cada um consome. Puxe sob demanda ao delegar ou criar subagente/skill.
alwaysApply: false
---

# Camada agêntica

> Mantido por `/camada-agentica`. Define como o trabalho é dividido entre o agente principal e
> subagentes de contexto isolado, para manter a janela enxuta (ver orçamento no `CLAUDE.md`).

## Quando delegar
- Pesquisa ampla / varredura de muitos arquivos → subagente de exploração (devolve conclusão, não dumps).
- Tasks paralelas marcadas `[P]` no `tasks.md` → um subagente por task.
- Trabalho que estoura o orçamento de contexto → isole em subagente.

## Subagentes definidos
| Subagente | Papel | Recebe | Devolve | MCPs |
|---|---|---|---|---|
| `domain-modeler` | modelar domínio/glossário | feature + `domain.md` | termos, agregados, eventos | — |
| `spec-reviewer` | endurecer specs/AC | `spec.md` | AC ambíguos, casos de borda | — |
| _…_ | | | | |

## Contrato de report-back
Todo subagente devolve: **o que fez · evidência (arquivos/linhas) · o que falta · riscos**. Sem prosa
de enrolação. O agente principal integra ao STATE/spec.

## Regras de MCP
- Só use um MCP presente na sessão (`mcp__<servidor>__*`). Conexão ≠ autorização.
- Confirme conta/workspace antes de ler; reconfirme antes de escrever. Ver `/integracoes`.
