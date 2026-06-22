---
name: setup-ci
description: Use para materializar os gates da esteira no CI/CD do projeto — auditoria, mermaid, rastreabilidade, fidelidade e testes — adaptando o workflow ao provedor (GitHub Actions, GitLab CI…) e aos comandos reais. Acione com /setup-ci.
---

# Skill: Setup CI (gates no pipeline)

Transforma os gates da esteira em **barreiras automáticas** no pipeline, com os comandos reais do
projeto. Gate que não roda na CI é só boa intenção.

## Princípios
- Cada gate deve ter **critério de conclusão checável** (passa/falha claro), não "parece ok".
- Comece pelos gates baratos e determinísticos; adicione testes/cobertura quando o projeto os tiver.

## Fase 1 — Descobrir o ambiente
Provedor de CI (GitHub Actions/GitLab/outro), runtime e os comandos reais de teste/lint/cobertura.

## Fase 2 — Materializar o workflow
Ajuste `.github/workflows/esteira.yml` (ou equivalente) para rodar:
- `node scripts/audit-esteira.mjs` — frontmatter, links, specs.
- `node scripts/validate-mermaid.mjs` — diagramas.
- `node scripts/trace-matrix.mjs` — rastreabilidade (AC sem task falha).
- `node scripts/eval-spec-fidelity.mjs` — fidelidade.
- o comando de **teste** do projeto + **cobertura** (descomente/ajuste).

## Fase 3 — Endurecer aos poucos
Comece com a rastreabilidade em modo padrão; quando houver testes por AC, ligue `--strict` no
`trace-matrix`/`eval`. Adicione SAST/estática quando disponível.

## Fase 4 — Documentar
Reflita os comandos em `docs/engineering/TESTING.md` (gates) e atualize `STATE.md`.
