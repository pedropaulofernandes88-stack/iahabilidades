# Arquitetura do spec-forge

Como o pacote funciona por dentro — para quem quer entender, contribuir ou estender.

## Princípio: uma fonte, várias views

O conteúdo existe **uma vez**, no formato do Claude (`template/CLAUDE.md` + `template/.claude/skills/*`).
Todo outro cliente é uma **view** derivada dessa fonte por um *adapter*. Isso evita o pior problema de
um template multi-agente: seis cópias do mesmo conteúdo que divergem com o tempo.

```mermaid
flowchart LR
    subgraph fonte["Fonte canônica (template/)"]
        MD["CLAUDE.md"]
        SK["skills/*/SKILL.md<br/>(+ irmãos de disclosure)"]
    end
    AD["bin/adapters.mjs<br/>emitFor()"]
    MD --> AD
    SK --> AD
    AD --> V1["Claude · verbatim"]
    AD --> V2["Codex · AGENTS.md + .agents/"]
    AD --> V3["Cursor · .mdc + commands"]
    AD --> V4["Copilot · .github/prompts"]
    AD --> V5["Gemini · GEMINI.md + .toml"]
    AD --> V6["Windsurf · .windsurf/workflows"]
```

### O registry de adapters (`bin/adapters.mjs`)

Cada cliente declara **para onde** vão as instruções e **como** as skills são materializadas:

| Cliente | Instruções | Skills | Frontmatter | Transform |
|---|---|---|---|---|
| Claude | `CLAUDE.md` | `.claude/skills/<n>/SKILL.md` | mantém | verbatim |
| Codex | `AGENTS.md` | `.agents/skills/<n>/SKILL.md` | remove | verbatim (skill-dir) |
| Cursor | `.cursor/rules/sdd.mdc` | `.cursor/commands/<n>.md` | mantém | flat .md |
| Copilot | `.github/copilot-instructions.md` | `.github/prompts/<n>.prompt.md` | remove | flat .md |
| Gemini | `GEMINI.md` | `.gemini/commands/<n>.toml` | remove | TOML |
| Windsurf | `.windsurf/rules/sdd.md` | `.windsurf/workflows/<n>.md` | remove | flat .md |

Duas transformações fazem o trabalho: `emitInstructions()` (tira o frontmatter quando o cliente não o
entende e reaponta as refs `.claude/skills` para o diretório do cliente) e `emitFor()` (gera os arquivos
de skill no layout certo — verbatim em diretório, ou achatado/convertido para TOML). Layouts **skill-dir**
levam junto os arquivos-irmãos de *progressive disclosure* (ex.: `DESIGN-IT-TWICE.md`), mantendo os links
internos vivos; layouts **flat** (1 arquivo por skill) só comportam o `SKILL.md` transformado.

## O CLI (`bin/cli.mjs`)

Três subcomandos, sem dependências (só `node:*`):

- **`init`** — copia o `template/` + emite as views dos clientes escolhidos. Arquivos existentes são
  **mantidos** (use `--force`). Grava `.spec-forge/manifest.json` (versão + clientes).
- **`update`** — refaz só a **maquinaria gerenciada** (skills, hooks, settings, scripts, workflow,
  `_templates` e as views), **preservando** seus docs/specs. Mostra o diff antes de aplicar.
- **`doctor`** — diagnóstico read-only: manifest, skills presentes, frontmatter, e coerência das views
  com o manifest. Exit ≠ 0 se houver problema (serve de gate em CI).

```mermaid
flowchart TD
    START["npx @pedropaulo/spec-forge"] --> CMD{subcomando}
    CMD -->|init| PICK["escolher clientes<br/>(menu ou --agent/--all)"]
    PICK --> COPY["copia template/ + emite views"] --> MAN["escreve manifest"]
    CMD -->|update| DIFF["calcula diff da maquinaria"] --> APPLY["aplica (preserva docs/specs)"]
    CMD -->|doctor| CHECK["valida manifest · skills · views"] --> EXIT["exit 0/1"]
```

## Os gates da esteira (`template/scripts/` + `esteira.yml`)

Quatro scripts determinísticos, sem dependências, que rodam na CI de cada projeto gerado:

```mermaid
flowchart LR
    PR["PR / push"] --> A["audit-esteira<br/>frontmatter · links · specs"]
    PR --> M["validate-mermaid<br/>diagramas válidos"]
    PR --> T["trace-matrix<br/>AC ↔ task ↔ teste"]
    PR --> E["eval-spec-fidelity<br/>placar spec→código"]
    A & M & T & E --> G{tudo verde?}
    G -->|sim| MERGE["✅ pode dar merge"]
    G -->|não| BLOCK["❌ bloqueia"]
```

O **`trace-matrix.mjs`** é o coração da rastreabilidade: extrai os `AC-N` dos títulos da `spec.md`,
cruza com `tasks.md` (cobertura de task, gate **duro**) e com os arquivos de teste que citam `[AC-N]`
(cobertura de teste, **aviso** por padrão, **duro** com `--strict`), e persiste `docs/traceability.json`.

## Por que sem dependências

ESM puro + `node:*` significa: `npx` instantâneo, zero árvore de `node_modules`, superfície de
segurança mínima e os mesmos scripts rodando idêntico em qualquer CI com Node ≥ 18. Todo comportamento
do CLI é coberto por `test/` (`node:test`), então o pacote é, ele próprio, um exemplo de SDD.
