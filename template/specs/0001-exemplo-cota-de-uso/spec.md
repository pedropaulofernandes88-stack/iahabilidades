---
name: spec
description: Spec (contrato) — exemplo (cota de uso). Modelo de referência da esteira.
alwaysApply: false
---

# Spec — Cota de uso por conta

> Exemplo de referência. Os AC abaixo têm task e teste correspondentes (ver `tasks.md` e
> `src/`), então o gate `/rastrear` passa neste scaffold.

## Resumo
Impedir que uma conta ultrapasse sua cota de uso no período, respondendo de forma clara quando exceder.

## Critérios de aceite

### AC-1 — Permitir uso dentro da cota
- **Dado** uma conta com cota de 100 e consumo 0
- **Quando** ela faz uma requisição
- **Então** a requisição é permitida e o consumo passa a 1

### AC-2 — Bloquear uso acima da cota
- **Dado** uma conta com cota de 100 e consumo 100
- **Quando** ela faz uma nova requisição
- **Então** a requisição é bloqueada e o consumo não aumenta

## Regras combinadas (matriz de decisão)
| Consumo vs. limite | Resultado | AC |
|---|---|---|
| consumo < limite | permite (incrementa) | AC-1 |
| consumo ≥ limite | bloqueia | AC-2 |

## Casos de borda
- `consumo == limite − 1`: última requisição permitida, depois bloqueia (coberto por AC-1/AC-2).

## Fora de escopo (vinculante)
- Cobrança por excedente; reset automático de período.

## Dependências / suposições
- O consumo é mantido por conta+período (porta `RepositorioDeCota`).
