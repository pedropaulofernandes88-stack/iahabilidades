---
name: evals
description: Use para medir a fidelidade spec→código de cada feature — planejamento (AC em tasks), verificação (AC em testes), SPEC_DEVIATION pendente — e dar um placar. Roda scripts/eval-spec-fidelity.mjs. Acione com /evals.
---

# Skill: Evals (fidelidade spec→código)

Mede, de forma barata e determinística, **o quanto o código honra a spec**. Não é nota de qualidade de
código; é o quanto cada AC está planejado, verificado e sem divergência pendente.

## Princípios
- Sinais objetivos (AC em tasks, AC em testes, marcas `SPEC_DEVIATION`), não julgamento subjetivo.
- O eval complementa a rastreabilidade: `/rastrear` diz *se* cobre; o eval dá o *placar*.

## Fluxo
1. Rode `node scripts/eval-spec-fidelity.mjs` (use `--strict --min=0.8` para falhar abaixo do limite).
2. Leia o placar por feature (plan% / verif%) e a contagem de `SPEC_DEVIATION`.
3. Para baixa fidelidade, aja:
   - **plan baixo** → AC sem task: complete `tasks.md` (ou rode `/nova-feature`).
   - **verif baixo** → AC sem teste: escreva o teste `[AC-N]` (fatia vertical).
   - **SPEC_DEVIATION** pendente → resolva via `/validar`.
4. Registre a tendência no `STATE.md`/retro. Considere ligar o `--strict` no CI quando estável.
