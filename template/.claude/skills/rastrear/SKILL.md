---
name: rastrear
description: Use para gerar/atualizar a matriz de rastreabilidade AC ↔ task ↔ teste e checar que nenhum critério de aceite ficou órfão. Roda scripts/trace-matrix.mjs e escreve docs/traceability.json. Acione com /rastrear.
---

# Skill: Rastrear (matriz de rastreabilidade)

Garante o elo da esteira: **todo `AC-N` da spec tem ≥1 task e ≥1 teste.** Um AC órfão é um buraco no
contrato — e o gate bloqueia o merge.

## Princípios
- Cobertura de **task** é obrigatória (gate duro); cobertura de **teste** é aviso até o `--strict`.
- O id do AC é a cola: ele aparece na `spec.md` (título `### AC-N`), na `tasks.md` (coluna *Cobre AC*)
  e no nome do teste (`[AC-N]`). Mantenha os três em sincronia.

## Fluxo
1. Rode `node scripts/trace-matrix.mjs` (gera `docs/traceability.json` + placar no terminal).
2. Para cada AC sem task: complete a `tasks.md` (qual task cobre o AC) — ou promova via `/nova-feature`.
3. Para cada AC sem teste: escreva o teste nomeando o id (`it("[AC-N] …")`) em **fatia vertical**.
4. Reexecute até **"todo AC tem task"**. No fechamento da feature, rode com `--strict` para exigir teste.
5. Atualize `STATE.md` se a quebra de tasks mudou.

> O `docs/traceability.json` é o artefato versionável da matriz — útil em revisão e auditoria.
