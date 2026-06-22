<div align="center">

# 🔨 spec-forge

### Da ideia ao código **rastreável**, em um comando.

Template de **Spec-Driven Development (SDD)** para 6 agentes de IA — onde a especificação
é o contrato, o prompt do agente **e** a fonte da verdade que a CI valida sozinha.

```bash
npx @pedropaulo/spec-forge
```

![Node](https://img.shields.io/badge/node-%E2%89%A518-339933?logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue)
![Dependências](https://img.shields.io/badge/deps-0%20runtime-success)
![Skills](https://img.shields.io/badge/skills-16-8a2be2)
![Clientes](https://img.shields.io/badge/clientes-Claude·Codex·Cursor·Copilot·Gemini·Windsurf-orange)

</div>

---

> **IA codando sem contexto vira retrabalho.** O spec-forge monta uma esteira que se valida sozinha:
> auditoria de estrutura, **matriz de rastreabilidade** (AC ↔ task ↔ teste) e eval de fidelidade
> spec→código rodando na CI. A spec deixa de ser documento morto e vira o **contrato executável**.

## 🧭 A esteira: 4 práticas que se completam

```mermaid
flowchart LR
    A["🧭 Lean Inception<br/>visão · personas · MVP"]
    B["🧩 DDD<br/>linguagem ubíqua · contexts"]
    C["📐 Tech Design Doc<br/>alternativas · trade-offs"]
    D["✅ SDD<br/>a spec é o contrato"]
    E["⚙️ Implementação<br/>código rastreável + testes"]
    A --> B --> C --> D --> E
    E -.->|gates de qualidade na CI| D
```

| Prática | Entrega | Por quê |
|---|---|---|
| 🧭 **Lean Inception** | visão, personas, jornadas, MVP | saber **o que** construir e **por quê** antes de codar |
| 🧩 **Domain-Driven Design** | linguagem ubíqua, bounded contexts | código que fala a língua do negócio envelhece melhor |
| 📐 **Technical Design Doc** | design + alternativas + trade-offs | pensar antes evita decisão difícil de reverter |
| ✅ **Spec-Driven Development** | a spec como fonte da verdade | a IA implementa com contexto e **rastreabilidade** |

## ⚡ Quickstart

```bash
npx @pedropaulo/spec-forge                 # menu interativo, na pasta atual
npx @pedropaulo/spec-forge meu-projeto     # numa pasta nova/existente
npx @pedropaulo/spec-forge --agent=claude,cursor
npx @pedropaulo/spec-forge --all           # gera as views de todos os clientes
npx @pedropaulo/spec-forge update          # atualiza só a maquinaria (preserva docs/specs)
npx @pedropaulo/spec-forge doctor          # diagnostica uma instalação existente
```

Depois, no seu agente: `/integracoes` → `/kickoff` → `/nova-feature` → … → `/handoff`.

## 🔌 Um conteúdo, seis agentes

O **Claude é a fonte canônica**. Cada outro cliente é uma **view** gerada no formato dele — nenhum
entra por padrão, você escolhe um ou mais.

```mermaid
flowchart TD
    SRC["📄 CLAUDE.md + .claude/skills/*<br/>— fonte canônica —"]
    SRC --> C1["🤖 Claude Code<br/>CLAUDE.md · .claude/"]
    SRC --> C2["🧠 Codex<br/>AGENTS.md · .agents/"]
    SRC --> C3["✏️ Cursor<br/>.cursor/rules · commands"]
    SRC --> C4["🐙 Copilot<br/>.github/prompts"]
    SRC --> C5["💎 Gemini<br/>GEMINI.md · .gemini/"]
    SRC --> C6["🌊 Windsurf<br/>.windsurf/workflows"]
```

> Como a geração funciona em detalhe: **[ARCHITECTURE.md](ARCHITECTURE.md)**.

## 🧩 As 16 skills (comandos do agente)

| | Skill | Faz |
|---|---|---|
| 🟢 **Descoberta** | `/kickoff` · `/integracoes` · `/mapear` · `/roadmap` | constituir o projeto, conectar ferramentas, mapear legado, priorizar |
| 🔵 **Design** | `/diagramar` · `/camada-agentica` · `/clarificar` | arquitetura em Mermaid, subagentes, **sabatina** de specs |
| 🟣 **Construção** | `/nova-feature` · `/rastrear` · `/validar` | abrir feature SDD, matriz de rastreabilidade, UAT |
| 🟠 **Qualidade** | `/revisar-pr` · `/setup-ci` · `/auditar` · `/evals` · `/metricas` | gates de PR/CI, conformidade, fidelidade, DORA |
| ⚪ **Sessão** | `/handoff` | pausar/retomar via `STATE.md` |

## ✨ O que diferencia (a ciência por trás)

- 🔗 **Matriz de rastreabilidade gerada** — `trace-matrix.mjs` cruza **AC ↔ task ↔ teste** e emite
  `docs/traceability.json`. Gate na CI: **falha se algum critério de aceite ficar órfão**. Nada de spec
  que ninguém testou.
- 🩺 **CLI auto-validado + `doctor`** — suíte `node:test` sem dependências e um `spec-forge doctor` que
  audita uma instalação (manifest, skills, frontmatter, coerência das views). O próprio pacote pratica SDD.
- 📜 **Constitution + DORA** — `docs/constitution.md` com os princípios imutáveis (o piso das specs) e
  métricas **DORA** (Lead Time, Deployment Frequency, Change Failure Rate, MTTR) medidas de git/PRs.
- 🧪 **Disciplina embutida** — sabatina 1-a-1 (`/clarificar`), *Design It Twice* (Ousterhout) no gate de
  design, e **TDD em fatias verticais** (tracer bullets) — um teste por AC, nomeando o id (`[AC-2]`).

## 📦 O que é instalado

```
projeto/
├── CLAUDE.md + views por cliente        # convenções do agente (fonte → views)
├── README.md                            # manual da esteira SDD
├── .claude/skills/ (16 skills)          # + hook de contexto (SessionStart)
├── .github/workflows/esteira.yml        # auditoria · mermaid · rastreabilidade · fidelidade
├── docs/
│   ├── constitution.md · STATE.md · glossary.md
│   ├── product/        (visão, jornadas, features, roadmap)
│   ├── architecture/   (diagramas, context map, ADRs)
│   └── engineering/    (testing, métricas DORA, camada agêntica)
├── specs/  (features NNNN-nome — spec.md é o contrato)
├── scripts/ (audit · trace-matrix · eval · mermaid)
└── src/    (DDD em camadas: interfaces → application → domain ← infrastructure)
```

## 🔬 Veja funcionando

O exemplo [`examples/cota`](examples/cota) é a esteira ponta a ponta: spec com `AC-1/AC-2` → tasks →
value object puro no domínio → testes nomeando cada AC → rastreabilidade verde.

```bash
cd examples/cota && node --test
node ../../template/scripts/trace-matrix.mjs --strict   # todo AC tem task + teste ✓
```

## 🛡️ Qualidade do próprio pacote

```bash
node --test            # 19 testes (adapters + scaffold)
npm run test:scaffold  # gera um scaffold completo e checa as 6 views
```

## Requisitos & licença

Node.js **≥ 18**, zero dependências de runtime. MIT © Pedro Paulo Fernandes.
Inspirado na ideia de esteira SDD de [`igoruehara/spec-driven`](https://github.com/igoruehara/spec-driven),
reescrito como produto próprio. Contribuições: **[CONTRIBUTING.md](CONTRIBUTING.md)**.
