# spec-forge

> Template de **Spec-Driven Development (SDD)** para agentes de IA — **Claude Code, Codex, Cursor,
> Copilot, Gemini e Windsurf** — em **um comando**.

```bash
npx @pedropaulo/spec-forge
```

IA codando sem contexto vira retrabalho. O **spec-forge** monta uma esteira que vai **da ideia ao
código rastreável**: a especificação é o contrato e o prompt do agente, e a esteira **se valida
sozinha** na CI (auditoria de estrutura, matriz de rastreabilidade e eval de fidelidade spec→código).

## As 4 práticas que se completam

| Prática | O que entrega | Por quê |
|---|---|---|
| 🧭 **Lean Inception** | visão, personas, jornadas, MVP | saber **o que** construir e **por quê**, antes de codar |
| 🧩 **DDD** | linguagem ubíqua, bounded contexts | código que fala a língua do negócio envelhece melhor |
| 📐 **Technical Design Doc** | design + alternativas + trade-offs | pensar antes evita decisão difícil de reverter |
| ✅ **SDD** | a spec como fonte da verdade | a IA implementa com contexto e **rastreabilidade** |

## Como usar

```bash
npx @pedropaulo/spec-forge                 # menu interativo, na pasta atual
npx @pedropaulo/spec-forge meu-projeto     # numa pasta nova/existente
npx @pedropaulo/spec-forge --agent=claude,cursor
npx @pedropaulo/spec-forge --all           # gera views para todos os clientes
npx @pedropaulo/spec-forge --force         # sobrescreve arquivos existentes
npx @pedropaulo/spec-forge update          # atualiza só a maquinaria (preserva docs/specs)
npx @pedropaulo/spec-forge doctor          # diagnostica uma instalação existente
```

O **Claude é a fonte canônica** do conteúdo; cada outro cliente é uma **view** gerada no formato dele
(`AGENTS.md`, `.cursor/`, `.github/prompts/`, `GEMINI.md`, `.windsurf/`…). Nenhum entra por padrão —
você escolhe um ou mais. É obrigatório selecionar ao menos um.

## As 16 skills (comandos do agente)

`/kickoff` · `/integracoes` · `/mapear` · `/diagramar` · `/roadmap` · `/camada-agentica` ·
`/nova-feature` · `/clarificar` · `/validar` · `/revisar-pr` · `/setup-ci` · `/metricas` ·
`/auditar` · `/evals` · `/rastrear` · `/handoff`

Fluxo típico: `/integracoes` → `/kickoff` → `/nova-feature` → (implementar) → `/validar` →
`/rastrear` → `/revisar-pr` → `/handoff`.

## O que tem de diferente

- 🔗 **Matriz de rastreabilidade gerada** — `scripts/trace-matrix.mjs` cruza **AC ↔ task ↔ teste** e
  emite `docs/traceability.json`. Gate na CI: **falha se algum critério de aceite ficar órfão**.
- 🩺 **CLI auto-validado + `doctor`** — suíte `node:test` sem dependências e um `spec-forge doctor`
  que audita uma instalação existente (manifest, skills, frontmatter, coerência das views).
- 📜 **Constitution + DORA** — `docs/constitution.md` com os princípios imutáveis do projeto e
  `docs/engineering/metrics.md` com as **4 chaves DORA** (Lead Time, Deployment Frequency,
  Change Failure Rate, MTTR) + Throughput, com como medir a partir de git/PRs.

## O que é instalado

```
projeto/
├── CLAUDE.md + views por cliente        # convenções do agente
├── README.md                            # manual da esteira SDD
├── .claude/skills/ (16 skills)
├── .github/workflows/esteira.yml        # auditoria + mermaid + rastreabilidade + evals + testes
├── docs/
│   ├── constitution.md · STATE.md · glossary.md
│   ├── product/ (visão, jornadas, features, roadmap)
│   ├── architecture/ (diagramas, context map, ADRs)
│   └── engineering/ (testing, métricas DORA, camada agêntica)
├── specs/ (features no padrão NNNN-nome)
├── scripts/ (auditoria, rastreabilidade, fidelidade)
└── src/ (estrutura DDD em camadas)
```

## Requisitos

Node.js **≥ 18**. Sem dependências de runtime.

## Licença

MIT © Pedro Paulo Fernandes. Inspirado na ideia de esteira SDD de `@igoruehara/spec-driven`,
reescrito como produto próprio com rastreabilidade gerada, `doctor` e métricas DORA.
