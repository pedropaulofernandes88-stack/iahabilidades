---
name: domain
description: Modelo de domínio da feature (tier arquitetural, DDD tático) — bounded context, linguagem ubíqua, agregados, eventos. Atualiza glossário e context-map.
alwaysApply: false
---

# Domínio — <feature>

> DDD tático. Os termos daqui sobem para `docs/glossary.md`; fronteiras novas vão para
> `docs/architecture/context-map.md`.

## Bounded context
<A qual contexto esta feature pertence? Cria um novo?>

## Linguagem ubíqua (novos termos)
| Termo | Definição |
|---|---|
| | |

## Agregados e entidades
- **<Agregado>** (raiz) — invariantes que protege; entidades/value objects internos.

## Eventos de domínio
- `<NomeDoEvento>` — quando ocorre, o que carrega, quem reage.

## Portas (interfaces do domínio)
- `<Repositório/Serviço>` — contrato que a `infrastructure/` implementa.
