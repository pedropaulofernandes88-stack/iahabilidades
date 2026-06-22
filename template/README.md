# Esteira SDD deste projeto

Este projeto usa **Spec-Driven Development**: a especificação é o contrato e o oráculo de teste.
Da ideia ao código rastreável, com gates de qualidade que rodam sozinhos na CI.

## A esteira, do começo ao fim

```
descoberta        modelagem        design           especificação      entrega
Lean Inception →  DDD          →   Tech Design Doc → SDD             →  implementação
(vision,          (glossário,      (design.md,       (spec.md = AC      (código + testes
 personas,         bounded          alternativas,     Given/When/Then)   por AC, rastreáveis)
 MVP)              contexts)         trade-offs)
```

Cada etapa tem uma **skill** e para num **gate** para review humano. A spec só vira código quando
está pronta (Definition of Ready); o código só faz merge quando fiel à spec (Definition of Done).

## Skills (comandos do agente)

| Skill | Quando usar |
|---|---|
| `/kickoff` | Constituir o projeto (greenfield/brownfield): constituição, visão, roadmap. |
| `/integracoes` | Conectar ferramentas do time + MCPs (Jira, Confluence, Context7…). |
| `/mapear` | Mapear um codebase existente para um documento de assessment. |
| `/diagramar` | Desenhar a arquitetura de alto nível em Mermaid. |
| `/roadmap` | Construir/revisar o roadmap. |
| `/camada-agentica` | Gerar regras, subagentes e workflows da camada agêntica. |
| `/nova-feature` | Abrir uma feature no padrão SDD (tier → spec → tasks). |
| `/clarificar` | Sabatina (uma pergunta por vez) para fechar specs/designs ambíguos. |
| `/validar` | UAT: mapear AC → teste, resolver SPEC_DEVIATION, checar o Definition of Done. |
| `/revisar-pr` | Gate de conformidade SDD em PRs. |
| `/setup-ci` | Materializar os gates no pipeline de CI/CD. |
| `/metricas` | DORA (Lead Time, Deployment Frequency, Change Failure Rate, MTTR) + Throughput. |
| `/auditar` | Validar a conformidade da esteira (frontmatter, links, rastreabilidade). |
| `/evals` | Medir a fidelidade spec→código. |
| `/rastrear` | Gerar/atualizar a matriz de rastreabilidade (AC ↔ task ↔ teste). |
| `/handoff` | Pausar/retomar via `docs/STATE.md`. |

## Tiers (quanta cerimônia)

| Tier | Quando | Artefatos |
|---|---|---|
| **Trivial** | ≤3 arquivos, sem decisão | só o PR (ou `specs/quick/` p/ deixar rastro) |
| **Pequeno** | feature isolada | `spec.md` + `tasks.md` |
| **Arquitetural** | nova fronteira de domínio / decisão irreversível | `product.md` + `design.md` + `domain.md` + `spec.md` + `tasks.md` |

Na dúvida, **promova de tier** — é barato.

## Definition of Ready (pode implementar?)
- [ ] Cada AC é **testável** e não-ambíguo (Given/When/Then).
- [ ] Non-goals e "out of scope" explícitos.
- [ ] Termos no `docs/glossary.md`.
- [ ] Tier arquitetural: `design.md` aprovado e ADRs abertos para decisões irreversíveis.

## Definition of Done (pode dar merge?)
Ver a lista executável no `CLAUDE.md`. Em resumo: AC verdes pelo gate de teste, **rastreabilidade sem
órfãos** (`/rastrear`), cobertura ≥ mínimo, estática limpa, sem SPEC_DEVIATION pendente, docs vivas.

## Gates automáticos (CI)

`.github/workflows/esteira.yml` roda em cada PR:
- **auditoria** (`scripts/audit-esteira.mjs`) — frontmatter, links, estrutura.
- **mermaid** (`scripts/validate-mermaid.mjs`) — diagramas válidos.
- **rastreabilidade** (`scripts/trace-matrix.mjs`) — todo AC tem task + teste, senão falha.
- **fidelidade** (`scripts/eval-spec-fidelity.mjs`) — spec ↔ código.

## Layout

```
docs/        constituição, STATE, glossário, product/, architecture/, engineering/
specs/       features NNNN-nome (spec.md é o contrato) + quick/ + _templates/
src/         DDD em camadas (ver src/README.md)
scripts/     auditoria, rastreabilidade, fidelidade, mermaid
.claude/     skills + hook de contexto + settings
```

Comece por `/integracoes` e `/kickoff`. Depois, cada feature por `/nova-feature`.
