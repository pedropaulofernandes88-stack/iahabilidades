---
name: tasks
description: Quebra de tasks da feature — cada task mapeia AC + plano de teste + status. Base da rastreabilidade e do tracking. Sempre necessária.
alwaysApply: false
---

# Tasks — <feature>

> Cada task cobre ≥1 `AC-N` e diz como será testada. A coluna **Cobre AC** alimenta o gate de
> rastreabilidade (`/rastrear`). `[P]` = paralelizável (candidata a subagente).

| # | Task | Cobre AC | Depende de | Plano de teste | Status | Issue |
|---|---|---|---|---|---|---|
| 1 | <implementar …> | AC-1 | — | `[AC-1]` teste unitário | todo | — |
| 2 | <implementar …> | AC-2 | 1 | `[AC-2]` teste de integração | todo | — |

> Status: `todo` · `doing` · `done`. Issue: chave Jira/Linear se houver tracking conectado.

## Comando de teste (gate executável)
```
<comando de teste do projeto>
```

## Definition of Ready desta feature
- [ ] Todo AC é testável e tem ≥1 task. <!-- gate /rastrear -->
- [ ] Non-goals e casos de borda explícitos na `spec.md`.
- [ ] Tier arquitetural: `design.md` aprovado.
