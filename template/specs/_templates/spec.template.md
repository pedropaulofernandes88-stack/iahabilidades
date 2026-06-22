---
name: spec
description: A especificação da feature — o CONTRATO. Critérios de aceite em Given/When/Then, casos de borda, fora de escopo. Fonte da verdade; oráculo de teste. Sempre necessária.
alwaysApply: false
---

# Spec — <feature>

> **A spec é o contrato.** Implemente a partir dela; cada `AC-N` é testável e nomeado num teste
> (`[AC-N]`). Ambíguo? Rode `/clarificar` antes de gravar. Use ids `AC-1, AC-2, …` (o gate de
> rastreabilidade procura por eles em `tasks.md` e nos testes).

## Resumo
<O que esta feature faz, em 1–2 frases.>

## Critérios de aceite

### AC-1 — <título curto>
- **Dado** <contexto/estado inicial>
- **Quando** <ação/evento>
- **Então** <resultado observável e verificável>

### AC-2 — <título curto>
- **Dado** …
- **Quando** …
- **Então** …

## Regras combinadas (matriz de decisão)
> Regra que depende de vários fatores (flags, estados, modos)? Tabela-verdade é mais densa e barata em
> tokens que prosa — e **cada linha vira um teste**.

| Fator A | Fator B | Resultado esperado | AC |
|---|---|---|---|
| | | | |

## Casos de borda
- <entrada limite / erro / concorrência → comportamento esperado>

## Fora de escopo (vinculante)
- <o que esta feature NÃO faz>

## Dependências / suposições
- <specs, serviços, dados de que depende>
