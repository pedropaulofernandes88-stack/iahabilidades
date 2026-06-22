---
name: integracoes
description: Use para inventariar e validar as ferramentas do time e os MCP servers (Jira, Linear, Confluence, Notion, Context7, GitHub…). Atualiza a tabela de MCP no CLAUDE.md e docs/engineering/_templates/integrations. Acione com /integracoes.
---

# Skill: Integrações (ferramentas + MCP)

Mapeia o que o time usa e **valida** cada conexão MCP, para as outras skills saberem o que podem
consumir com segurança. Escrita em ferramenta externa é sempre confirmada.

## Princípios
- **Conexão ≠ autorização.** Um MCP ativo na sessão (`mcp__<servidor>__*`) não autoriza uso. Antes de
  ler, confirme **qual conta/workspace** a conexão aponta. Antes de **escrever** (criar issue,
  publicar), **reconfirme** o destino — escrever na conta errada (ex.: Jira pessoal vs. do projeto) vaza dado.
- *Tools-aware:* só registre MCP realmente presente na sessão. Os demais ficam como "desejados".

## Fase 1 — Levantar o stack
Pergunte (em lote) o que o time usa para: gestão (Jira/Linear), docs (Confluence/Notion),
código (GitHub/GitLab), libs/referência (Context7), observabilidade, etc.

## Fase 2 — Validar cada MCP presente
Para cada `mcp__<servidor>__*` na sessão:
1. Faça uma leitura mínima para descobrir **conta/workspace** e registre.
2. Marque o **escopo** (somente leitura vs. escreve) e **quais skills** consomem.

## Fase 3 — Registrar
- Atualize a tabela **"Ferramentas conectadas (MCP)"** no `CLAUDE.md`.
- Materialize `docs/engineering/integrations.md` a partir de `_templates/integrations.template.md`.
- O que o time usa mas não tem MCP → registre como **desejado/pendência** (não bloqueie).

## Fase 4 — Roteamento
Aponte quais skills passam a usar cada MCP (ex.: `/nova-feature` lê story do Jira; `/metricas` lê PRs).
Encerre lembrando: reconfirmar destino antes de qualquer escrita.
