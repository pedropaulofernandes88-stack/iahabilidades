---
name: auditar
description: Use para auditar a conformidade estrutural da esteira — frontmatter dos docs, links que resolvem, skills válidas, specs com AC e tasks. Roda scripts/audit-esteira.mjs e corrige o que estiver fora. Acione com /auditar.
---

# Skill: Auditar (conformidade da esteira)

Confere que a **maquinaria** da esteira está íntegra: docs com frontmatter, links vivos, skills bem
formadas, specs completas. É o checkup que mantém a esteira confiável.

## Princípios
- Auditoria é read-only no diagnóstico; correções são pequenas e localizadas.
- Critério de conclusão: `scripts/audit-esteira.mjs` **verde** (exit 0).

## Fluxo
1. Rode `node scripts/audit-esteira.mjs`.
2. Para cada erro, corrija na fonte:
   - **frontmatter faltando** → adicione `name`/`description`/`alwaysApply` no doc.
   - **link quebrado** → conserte o alvo (lembre: ADR é imutável, crie um novo se preciso).
   - **skill sem name/description** → ajuste o `SKILL.md`.
   - **spec sem AC ou sem tasks.md** → complete via `/nova-feature`.
3. Rode também `node scripts/validate-mermaid.mjs` e **`/rastrear`** para fechar o quadro.
4. Reexecute até verde. Atualize `STATE.md` se algo estrutural mudou.
