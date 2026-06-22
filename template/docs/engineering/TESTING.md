---
name: TESTING
description: Estratégia de testes e gates executáveis — como cada AC vira teste, cobertura mínima, comandos. Puxe sob demanda ao implementar, validar (/validar) ou revisar PR.
alwaysApply: false
---

# Estratégia de testes

> O teste é o oráculo da spec. Cada `AC-N` da `spec.md` tem ≥1 teste que o nomeia (ex.: `[AC-2]`).

## Pirâmide
- **Unidade** (maioria) — domínio puro, sem I/O. Rápidos e determinísticos.
- **Integração** — adapters/infra contra recursos reais ou fakes fiéis.
- **E2E/contrato** (poucos) — fluxos de borda (`interfaces/`).

## Do AC ao teste
1. Leia o `AC-N` (Given/When/Then).
2. Escreva o teste com o id no nome: `it("[AC-2] bloqueia acima da cota", …)`.
3. Implemente até o teste passar. Sem teste verde, o AC não está "feito".

## Fatias verticais (tracer bullets), não horizontais
Implemente **um AC por vez**, em ciclo `red → green`: escreva **um** teste que falha, faça o **mínimo**
de código para passar, repita. **Nunca** escreva todos os testes de uma vez e depois todo o código
("fatia horizontal") — isso gera testes do *formato* das coisas, não do *comportamento* real, e que
passam quando o comportamento quebra. Cada teste responde ao que você aprendeu no ciclo anterior.

- Um teste por vez; só o código necessário para o teste atual; não antecipe testes futuros.
- **Não refatore enquanto está `red`** — chegue ao verde primeiro, refatore depois (testes verdes a cada passo).
- Teste comportamento pela **interface pública**, não detalhe de implementação — assim sobrevive a refactor.

## Gates (comandos do projeto)
> Ajuste no `/setup-ci`. Exemplos:
- **Testes:** `<comando de teste do projeto>`
- **Cobertura mínima:** `<ex.: 80%>` — relatório anexado ao PR.
- **Estática:** type-check + lint + complexidade + SAST.
- **Rastreabilidade:** `node scripts/trace-matrix.mjs` (todo AC tem task + teste).

## Definition of Done (resumo)
Ver `CLAUDE.md`. O merge exige todos os gates verdes — evidência, não inspeção visual.
