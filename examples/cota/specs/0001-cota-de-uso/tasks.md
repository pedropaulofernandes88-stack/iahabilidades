---
name: tasks
description: Tasks — exemplo cota de uso ponta a ponta.
alwaysApply: false
---

# Tasks — Cota de uso por conta

| # | Task | Cobre AC | Depende de | Plano de teste | Status |
|---|---|---|---|---|---|
| 1 | `Cota` (value object) com `registrarUso()` | AC-1, AC-2 | — | `[AC-1]` e `[AC-2]` unitários | done |

## Comando de teste
```
node --test
```
