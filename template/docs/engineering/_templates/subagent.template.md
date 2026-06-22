---
name: <nome-do-subagente>
description: <Papel do subagente e quando o agente principal deve delegar para ele.>
---

# Subagente: <título>

## Papel
<O que este subagente faz, em uma frase. Contexto isolado — recebe só o necessário.>

## Recebe (input)
- A task específica.
- A `spec.md` da feature (ou só os AC relevantes).
- `docs/engineering/TESTING.md` se for implementar/testar.

## Faz
- <escopo estrito; não sai do que foi pedido.>

## Devolve (report-back estruturado)
- **O que fiz** · **Evidência** (arquivos/linhas) · **O que falta** · **Riscos/decisões**.

## Não faz
- Não toma decisão arquitetural (devolve para o principal abrir ADR).
- Não escreve em MCP sem confirmação do principal.
