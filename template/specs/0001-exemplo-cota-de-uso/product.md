---
name: product
description: Recorte de produto — exemplo (cota de uso). Modelo de referência da esteira.
alwaysApply: false
---

# Produto — Cota de uso por conta

> Exemplo de referência. Substitua por features reais via `/nova-feature`.

- **Story/épico:** —

## Problema
Contas sem limite consomem recursos de forma imprevisível, estourando custo e degradando o serviço
para todos. Falta um teto por período.

## Para quem
Operação/billing, que precisa proteger a plataforma; e o cliente, que quer previsibilidade.

## Métrica de sucesso
Zero incidentes de abuso por excesso de uso; 100% das requisições acima da cota recebem `429`.

## Goals
- Definir uma cota por conta e período.
- Bloquear uso acima da cota com resposta clara.

## Non-goals
- Cobrança/overage pago (fica para outra feature).
- Cotas por endpoint individual.
