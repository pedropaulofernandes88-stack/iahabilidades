---
name: spec
description: Spec (contrato) — exemplo cota de uso ponta a ponta.
alwaysApply: false
---

# Spec — Cota de uso por conta

## Resumo
Impedir que uma conta ultrapasse sua cota de uso no período.

## Critérios de aceite

### AC-1 — Permitir uso dentro da cota
- **Dado** uma conta com cota 100 e consumo 0
- **Quando** ela registra um uso
- **Então** é permitido e o consumo passa a 1

### AC-2 — Bloquear uso acima da cota
- **Dado** uma conta com cota 100 e consumo 100
- **Quando** ela registra um novo uso
- **Então** é bloqueado e o consumo não aumenta

## Fora de escopo
- Cobrança por excedente; reset de período.
