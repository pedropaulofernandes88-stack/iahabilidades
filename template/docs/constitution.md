---
name: constitution
description: Princípios imutáveis do projeto (qualidade, segurança, processo). Contexto base — sempre ativo. Emende só com ADR.
alwaysApply: true
---

# Constituição do projeto

Os princípios abaixo são o **piso inegociável** da esteira. Uma `spec.md` não pode contrariá-los;
para mudar um princípio, **emende esta constituição com um ADR** justificando — depois ajuste as specs.
Estilo ADR-0: poucos artigos, estáveis, citáveis por número.

> Preencha/edite no `/kickoff`. O que está aqui é um ponto de partida sensato.

## Artigo 1 — A spec é a fonte da verdade
O código serve à `spec.md`. Divergência é tratada como `SPEC_DEVIATION` (ver `CLAUDE.md`), nunca
silenciada. Implementar além do escopo da spec é proibido.

## Artigo 2 — Rastreabilidade não é opcional
Todo critério de aceite (`AC-N`) mapeia para ≥1 task e ≥1 teste. Um AC órfão **bloqueia o merge**
(gate `/rastrear`). Decisões difíceis de reverter viram ADR imutável.

## Artigo 3 — Qualidade verificável, não inspeção visual
"Funciona" significa **gate executável verde**: testes dos AC, cobertura ≥ mínimo do projeto, análise
estática limpa. Evidência (relatório no PR) vence opinião.

## Artigo 4 — Linguagem ubíqua
Um termo, um significado, em todo lugar (código, spec, conversa). O `docs/glossary.md` é a autoridade.
Termo novo entra no glossário no mesmo PR.

## Artigo 5 — Dependência aponta para dentro
`src/` segue DDD: `interfaces → application → domain ← infrastructure`. O `domain/` não conhece
framework nem I/O. Violar a regra de camadas é um defeito, não estilo.

## Artigo 6 — Segurança e dados por padrão
Sem segredo em repo. Conexão MCP ativa **não** autoriza uso: confirme conta/workspace antes de ler e
**reconfirme antes de escrever**. Ações outward-facing (criar issue, publicar, enviar) → confirme antes.

## Artigo 7 — Contexto enxuto, delegação deliberada
Carregue só o necessário (`alwaysApply` vs. sob demanda). Pesquisa e tarefas paralelas vão para
subagentes com contexto isolado. A janela é para o trabalho, não para o repo inteiro.

## Artigo 8 — Honestidade sobre incerteza
Nunca invente API, padrão ou comportamento. Não sabe? Diga "não sei" e sinalize. Incerteza explícita
é melhor que um chute confiante.

---
_Emendas: registre cada mudança como ADR em `docs/architecture/adr/` e cite o número aqui._
