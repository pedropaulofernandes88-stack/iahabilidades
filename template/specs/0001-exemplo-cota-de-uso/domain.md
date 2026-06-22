---
name: domain
description: Modelo de domínio — exemplo (cota de uso). Modelo de referência da esteira.
alwaysApply: false
---

# Domínio — Cota de uso por conta

## Bounded context
Billing.

## Linguagem ubíqua (novos termos)
| Termo | Definição |
|---|---|
| Cota | Limite de uso por período atribuído a uma conta. |
| Consumo | Uso acumulado de uma conta no período corrente. |
| Período | Janela de tempo em que a cota é contada (ex.: mês). |

## Agregados e entidades
- **Cota** (value object) — invariante: `consumo ≤ limite`. Sabe responder `excedida()`.

## Eventos de domínio
- `CotaExcedida` — emitido quando uma requisição é bloqueada; carrega conta + período.

## Portas (interfaces do domínio)
- `RepositorioDeCota` — carrega/persiste o consumo por conta+período.
