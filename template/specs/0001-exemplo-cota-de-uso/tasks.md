---
name: tasks
description: Tasks — exemplo (cota de uso). Modelo de referência da esteira.
alwaysApply: false
---

# Tasks — Cota de uso por conta

| # | Task | Cobre AC | Depende de | Plano de teste | Status | Issue |
|---|---|---|---|---|---|---|
| 1 | `Cota` (value object) com `permitir()`/`excedida()` | AC-1, AC-2 | — | `[AC-1]` e `[AC-2]` testes unitários | done | — |
| 2 | Tradução de bloqueio em HTTP 429 na borda | AC-2 | 1 | `[AC-2]` teste de integração | todo | — |

## Comando de teste (gate executável)
```
node --test
```

## Definition of Ready desta feature
- [x] Todo AC é testável e tem ≥1 task.
- [x] Non-goals e casos de borda explícitos na `spec.md`.
- [x] Tier arquitetural: `design.md` aprovado.
