---
name: validar
description: Use para validar uma feature implementada (UAT) — mapear cada AC a um teste verde, resolver SPEC_DEVIATION, rodar os gates de TESTING.md e checar o Definition of Done antes do merge. Atualiza STATE.md. Acione com /validar.
---

# Skill: Validar (UAT e gates)

Confere que o que foi construído é **fiel à spec** — por **evidência executável**, não inspeção visual.
A spec é o oráculo; cada AC vira um teste verde.

## Princípios
- "Funciona" = **gate verde** (testes dos AC + cobertura + estática), com relatório no PR.
- Não conserte código aqui sem registrar: divergência vira `SPEC_DEVIATION` decidida com o dono da spec.

## Fase 1 — Mapear AC → teste
Para cada `AC-N` da `spec.md`, encontre o teste que o nomeia (`[AC-N]`). Falta um? É um buraco de
cobertura — crie o teste (fatia vertical: um teste, mínimo de código) ou sinalize.

## Fase 2 — Rodar os gates
Rode o comando de teste do projeto (`tasks.md`), a cobertura e a estática (ver `docs/engineering/TESTING.md`).
Rode também **`/rastrear`** (sem AC órfão) e `scripts/eval-spec-fidelity.mjs`.

## Fase 3 — Resolver divergências
Cada `SPEC_DEVIATION` no código: decida com o dono — **corrige o código** (a spec vence) ou **atualiza
a spec** conscientemente (ADR se irreversível). Nada divergente em silêncio.

## Fase 4 — Definition of Done
Percorra a checklist do `CLAUDE.md`. Tudo verde → a feature está pronta para o merge.

## Fase 5 — Fechar
Atualize `docs/STATE.md` (concluído, próximo passo, decisões). Ofereça `/revisar-pr` para o PR e
`/handoff` se for pausar.
