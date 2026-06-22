---
name: context-map
description: Mapa de bounded contexts e relações entre eles (DDD estratégico). Puxe sob demanda ao modelar domínio ou cruzar fronteiras de contexto.
alwaysApply: false
---

# Context map (DDD estratégico)

> Fronteiras de domínio e como se relacionam. Atualize quando um `domain.md` cria/move fronteira.

```mermaid
graph LR
  A[Contexto A] -->|Customer/Supplier| B[Contexto B]
  A -->|ACL| C[Contexto C externo]
```

## Contextos
| Bounded context | Responsabilidade | Linguagem própria | Relação |
|---|---|---|---|
| | | | |

> Padrões de relação: Partnership, Customer/Supplier, Conformist, Anti-Corruption Layer (ACL),
> Shared Kernel, Open Host Service.
