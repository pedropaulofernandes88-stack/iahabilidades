# ADR-0001 — Registrar decisões de arquitetura

- **Status:** Aceito
- **Data:** 2026-01-01
- **Decisores:** time

## Contexto
Decisões arquiteturais difíceis de reverter precisam de memória durável e citável. Sem isso, o
"porquê" se perde e cada nova pessoa re-litiga o que já foi decidido.

## Decisão
Usar **Architecture Decision Records (ADR)** numerados e **imutáveis** em `docs/architecture/adr/`.
Um ADR não é editado; quando uma decisão muda, cria-se um novo ADR que **supersede** o anterior
(anote `Supersedes: ADR-NNNN` / `Superseded by: ADR-MMMM`).

## Consequências
- (+) Histórico de decisões rastreável; onboarding mais rápido.
- (+) `STATE.md` fica só com estado volátil; decisão durável mora no ADR.
- (−) Disciplina: lembrar de abrir ADR quando a decisão é irreversível (gate no Definition of Done).

## Alternativas consideradas
- Decisões só em PRs/commits — perdem-se no ruído.
- Wiki editável — sem imutabilidade, o "porquê" original some.
