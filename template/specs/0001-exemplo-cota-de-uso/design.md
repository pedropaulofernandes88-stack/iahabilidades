---
name: design
description: Technical Design Doc — exemplo (cota de uso). Modelo de referência da esteira.
alwaysApply: false
---

# Design — Cota de uso por conta

## Solução proposta
Um value object `Cota` no domínio guarda o limite e o consumo do período. Um serviço de aplicação
`VerificarCota` decide permitir/bloquear. A borda (`interfaces/`) traduz bloqueio em HTTP `429`.

## Os 5 eixos
| Eixo | Decisão | Justificativa |
|---|---|---|
| **Stack** | Node.js + ESM | já é o padrão do projeto |
| **Arquitetura** | DDD em camadas; regra no domínio | testável sem I/O |
| **Infra/deploy** | sem infra nova nesta feature | escopo mínimo |
| **Qualidade** | testes unitários por AC | oráculo da spec |
| **Observabilidade** | logar bloqueios com conta+período | base do alerta de abuso |

## Alternativas e trade-offs
| Opção | Prós | Contras | Decisão |
|---|---|---|---|
| A — regra no domínio | testável, pura | nenhum relevante | ✅ |
| B — regra no middleware HTTP | rápido de escrever | acopla regra à borda, difícil testar | |

## Riscos
- Contagem concorrente subestimar consumo → mitigar com incremento atômico (fora do escopo deste exemplo).

## ADRs gerados
- —
