#!/usr/bin/env node
// @pedropaulo/spec-forge — esteira Spec-Driven Development para agentes de IA.
//
// Uso:
//   npx @pedropaulo/spec-forge [dir] [opções]            scaffolda a esteira (init)
//   npx @pedropaulo/spec-forge update [dir] [opções]     atualiza só a "maquinaria" da esteira
//   npx @pedropaulo/spec-forge doctor [dir]              diagnostica uma instalação existente
//
// init    cria tudo; arquivos existentes são MANTIDOS (use --force para sobrescrever).
// update  refaz apenas os arquivos gerenciados (skills, hooks, settings, _templates, scripts,
//         workflow, e as views dos clientes extras) — PRESERVA seus docs/specs. Mostra o que muda.
// doctor  não escreve nada; valida manifest, skills, frontmatter e coerência das views (exit ≠ 0 se falhar).
//
// Multi-cliente: o Claude é a fonte canônica do conteúdo, mas é um cliente escolhível como qualquer
//   outro (Codex, Cursor, Copilot, Gemini, Windsurf) — nenhum entra por padrão. Escolha um ou mais no
//   menu interativo ou via --agent=claude,cursor (ou --all). É obrigatório selecionar ao menos um.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { ADAPTERS, ALL_AGENTS, isValidAgent, emitFor, parseSkill } from "./adapters.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const TEMPLATE_DIR = resolve(__dirname, "..", "template");
const VERSION = JSON.parse(readFileSync(resolve(__dirname, "..", "package.json"), "utf8")).version;
const MANIFEST = ".spec-forge/manifest.json";

const args = process.argv.slice(2);
const flags = args.filter((a) => a.startsWith("-"));
const positional = args.filter((a) => !a.startsWith("-"));
const KNOWN_CMDS = new Set(["init", "update", "doctor"]);
const cmd = KNOWN_CMDS.has(positional[0]) ? positional[0] : "init";
const targetArg = (cmd === "init" ? positional[0] : positional[1]) || ".";
const targetDir = resolve(process.cwd(), targetArg);
const force = flags.includes("--force");
const yes = flags.includes("--yes") || flags.includes("-y");
const all = flags.includes("--all");
const agentFlag = flags.find((f) => f.startsWith("--agent="));

const c = {
  bold: (s) => `\x1b[1m${s}\x1b[0m`,
  green: (s) => `\x1b[32m${s}\x1b[0m`,
  red: (s) => `\x1b[31m${s}\x1b[0m`,
  yellow: (s) => `\x1b[33m${s}\x1b[0m`,
  cyan: (s) => `\x1b[36m${s}\x1b[0m`,
  dim: (s) => `\x1b[2m${s}\x1b[0m`,
};

function listFiles(dir, base = dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...listFiles(full, base));
    else out.push(relative(base, full));
  }
  return out;
}

// Lê os SKILL.md canônicos (template/.claude/skills/<name>/SKILL.md) + arquivos-irmãos
// de progressive disclosure (ex.: DESIGN-IT-TWICE.md), para as views skill-dir ficarem completas.
function readSkills() {
  const base = join(TEMPLATE_DIR, ".claude", "skills");
  if (!existsSync(base)) return [];
  return readdirSync(base)
    .filter((name) => existsSync(join(base, name, "SKILL.md")))
    .map((name) => {
      const dir = join(base, name);
      const extras = readdirSync(dir)
        .filter((f) => f !== "SKILL.md" && statSync(join(dir, f)).isFile())
        .map((f) => ({ file: f, content: readFileSync(join(dir, f), "utf8") }));
      return { name, raw: readFileSync(join(dir, "SKILL.md"), "utf8"), extras };
    });
}

// Plano de emissão dos clientes extras: [{ rel, content }] já transformados.
function extraEmissions(agents) {
  const claudeMd = readFileSync(join(TEMPLATE_DIR, "CLAUDE.md"), "utf8");
  const skills = readSkills();
  const out = [];
  for (const id of agents) {
    if (id === "claude" || !ADAPTERS[id]) continue;
    out.push(...emitFor(ADAPTERS[id], claudeMd, skills));
  }
  return out;
}

// Arquivos do layout exclusivo do Claude (CLAUDE.md + .claude/) — só gravados se o Claude for escolhido.
function isClaudeLayout(rel) {
  const r = rel.replace(/\\/g, "/");
  return r === "CLAUDE.md" || r.startsWith(".claude/");
}

// Arquivos "gerenciados" — seguros de atualizar (maquinaria, não docs/specs do usuário).
function isManaged(rel) {
  const r = rel.replace(/\\/g, "/");
  return (
    r.startsWith(".claude/skills/") ||
    r.startsWith(".claude/hooks/") ||
    r === ".claude/settings.json" ||
    r.startsWith(".github/workflows/") ||
    r.startsWith("scripts/") ||
    r.includes("/_templates/")
  );
}

const sameFile = (templateRel, dest) =>
  existsSync(dest) && readFileSync(join(TEMPLATE_DIR, templateRel), "utf8") === readFileSync(dest, "utf8");
const sameContent = (content, dest) => existsSync(dest) && readFileSync(dest, "utf8") === content;

const confirm = async (q) => {
  if (yes) return true;
  const rl = createInterface({ input: stdin, output: stdout });
  const ans = (await rl.question(`  ${q} ${c.dim("(s/N) ")}`)).trim().toLowerCase();
  rl.close();
  return ["s", "sim", "y", "yes"].includes(ans);
};

const copyTemplate = (rel) => {
  const dest = join(targetDir, rel);
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(join(TEMPLATE_DIR, rel), dest);
};
const writeOut = (rel, content) => {
  const dest = join(targetDir, rel);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, content);
};

const readManifest = () => {
  const f = join(targetDir, MANIFEST);
  if (existsSync(f)) {
    try { return JSON.parse(readFileSync(f, "utf8")); } catch { /* corrompido → trata como legado */ }
  }
  if (existsSync(join(targetDir, ".claude"))) return { version: "—", agents: ["claude"] }; // install legado
  return null;
};
const writeManifest = (agents) =>
  writeOut(MANIFEST, JSON.stringify({ version: VERSION, agents }, null, 2) + "\n");

// Seleção explícita via flags (--all / --agent=). Devolve a lista de ids, ou null se nenhuma flag foi dada.
function agentsFromFlags() {
  if (all) return ALL_AGENTS.map((a) => a.id);
  if (agentFlag) {
    const ids = agentFlag.slice("--agent=".length).split(",").map((s) => s.trim()).filter(Boolean);
    const unknown = ids.filter((id) => !isValidAgent(id));
    if (unknown.length) console.log(c.yellow(`  Cliente(s) desconhecido(s) ignorado(s): ${unknown.join(", ")}`));
    return [...new Set(ids.filter(isValidAgent))];
  }
  return null;
}

// Resolve os clientes do INIT — exige ao menos um (interativo re-pergunta; headless falha).
async function resolveAgentsInit() {
  const flagged = agentsFromFlags();
  if (flagged) {
    if (!flagged.length) {
      console.log(c.yellow("\n  Nenhum cliente válido informado. Use --agent=claude,cursor (ou --all).\n"));
      process.exit(1);
    }
    return flagged;
  }
  if (yes) {
    console.log(c.yellow("\n  Modo não-interativo: informe os clientes com --agent=<ids> ou --all.\n"));
    process.exit(1);
  }
  return pickAgents();
}

// Menu multi-seleção sem dependências (robusto em qualquer terminal/Windows). Exige ≥ 1 escolha.
async function pickAgents() {
  console.log(c.bold("  Clientes de IA a gerar") + c.dim("  (Claude é a fonte das views dos demais)\n"));
  ALL_AGENTS.forEach((a, i) =>
    console.log(`    ${c.cyan(String(i + 1))}. ${a.label} ${c.dim(a.hint || a.instructions.to)}`));
  console.log(c.dim(`\n  Digite os números separados por vírgula (ex.: 1,3) ou ${c.cyan("all")} p/ todos.`));
  const rl = createInterface({ input: stdin, output: stdout });
  try {
    for (;;) {
      const ans = (await rl.question("  > ")).trim().toLowerCase();
      if (ans === "all" || ans === "todos") return ALL_AGENTS.map((a) => a.id);
      const picked = new Set();
      for (const tok of ans.split(/[\s,]+/).filter(Boolean)) {
        const n = Number(tok);
        if (Number.isInteger(n) && n >= 1 && n <= ALL_AGENTS.length) picked.add(ALL_AGENTS[n - 1].id);
        else if (isValidAgent(tok)) picked.add(tok);
      }
      if (picked.size) return [...picked];
      console.log(c.yellow("  Escolha ao menos um cliente (ex.: 1 p/ Claude)."));
    }
  } finally {
    rl.close();
  }
}

async function init() {
  console.log(c.bold("\n  spec-forge") + c.dim(`  v${VERSION} — scaffold\n`));
  console.log(`  Destino: ${c.cyan(targetDir)}\n`);

  const agents = await resolveAgentsInit();
  const wantsClaude = agents.includes("claude");
  const extras = agents.filter((id) => id !== "claude");
  const labels = agents.map((id) => ADAPTERS[id].label).join(", ");

  const templateFiles = listFiles(TEMPLATE_DIR).filter((f) => wantsClaude || !isClaudeLayout(f));
  const emissions = extraEmissions(extras);
  const totalFiles = templateFiles.length + emissions.length;
  const collisions =
    templateFiles.filter((f) => existsSync(join(targetDir, f))).length +
    emissions.filter((e) => existsSync(join(targetDir, e.rel))).length;
  if (collisions && !force) {
    console.log(c.yellow(`  ${collisions} arquivo(s) já existem — serão MANTIDOS (use --force).`));
    console.log(c.dim(`  Dica: para só atualizar a esteira, use ${c.cyan("update")}.\n`));
  }
  console.log(c.dim(`  Clientes: ${labels}\n`));
  if (!(await confirm(`Scaffoldar ${totalFiles} arquivos em ${c.cyan(relative(process.cwd(), targetDir) || ".")}?`))) {
    return console.log(c.dim("\n  Cancelado.\n"));
  }

  mkdirSync(targetDir, { recursive: true });
  let written = 0, skipped = 0;
  for (const f of templateFiles) {
    if (existsSync(join(targetDir, f)) && !force) { skipped++; continue; }
    copyTemplate(f); written++;
  }
  for (const e of emissions) {
    if (existsSync(join(targetDir, e.rel)) && !force) { skipped++; continue; }
    writeOut(e.rel, e.content); written++;
  }
  writeManifest(agents);

  console.log(c.green(`\n  ✓ ${written} arquivos criados`) + (skipped ? c.dim(`  (${skipped} mantidos)`) : "") + "\n");
  if (extras.length) console.log(c.dim(`  Views geradas: ${extras.map((id) => ADAPTERS[id].instructions.to).join(" · ")}\n`));
  console.log(c.bold("  Próximos passos:"));
  console.log(`    1. ${c.dim("git init")} ${c.dim("(se ainda não for um repo)")}`);
  console.log(`    2. No seu agente: ${c.cyan("/integracoes")} → ${c.cyan("/kickoff")} → ${c.cyan("/nova-feature")}`);
  console.log(c.dim("\n  Leia o README.md gerado para a esteira completa.\n"));
}

async function update() {
  const manifest = readManifest();
  if (!manifest) {
    console.log(c.yellow("\n  Não parece um projeto da esteira (sem manifest e sem .claude). Rode o init primeiro.\n"));
    process.exit(1);
  }
  // União dos clientes instalados com os pedidos via flag (permite ADICIONAR um cliente no update).
  const requested = agentsFromFlags() ?? [];
  const agents = [...new Set([...manifest.agents, ...requested])];
  const wantsClaude = agents.includes("claude");
  const extras = agents.filter((id) => id !== "claude");

  console.log(c.bold("\n  spec-forge update") + c.dim(`  ${manifest.version || "—"} → v${VERSION}\n`));
  console.log(`  Alvo: ${c.cyan(targetDir)}`);
  console.log(c.dim(`  Clientes: ${agents.map((id) => ADAPTERS[id].label).join(", ")}\n`));

  // Maquinaria gerenciada: arquivos do layout compartilhado (+ Claude, se escolhido) + views dos extras.
  const managedTemplate = listFiles(TEMPLATE_DIR).filter(isManaged).filter((f) => wantsClaude || !isClaudeLayout(f));
  // Ao ADICIONAR o Claude num projeto que não o tinha, semeia o CLAUDE.md — só se faltando (é doc, nunca sobrescrito).
  if (wantsClaude && !existsSync(join(targetDir, "CLAUDE.md"))) managedTemplate.push("CLAUDE.md");
  const managedExtra = extraEmissions(extras);

  const tplNew = managedTemplate.filter((f) => !existsSync(join(targetDir, f)));
  const tplChanged = managedTemplate.filter((f) => existsSync(join(targetDir, f)) && !sameFile(f, join(targetDir, f)));
  const extNew = managedExtra.filter((e) => !existsSync(join(targetDir, e.rel)));
  const extChanged = managedExtra.filter((e) => existsSync(join(targetDir, e.rel)) && !sameContent(e.content, join(targetDir, e.rel)));

  const news = [...tplNew, ...extNew.map((e) => e.rel)];
  const changes = [...tplChanged, ...extChanged.map((e) => e.rel)];
  if (!news.length && !changes.length) {
    writeManifest(agents); // garante o manifest mesmo em install legado já atualizado
    return console.log(c.green("  ✓ Esteira já está atualizada — nada a fazer.\n"));
  }
  console.log(c.bold("  Mudanças na maquinaria da esteira (seus docs/specs NÃO são tocados):"));
  for (const f of news) console.log(c.green(`    + ${f}`));
  for (const f of changes) console.log(c.yellow(`    ~ ${f}`));
  console.log("");
  if (!(await confirm(`Aplicar ${news.length + changes.length} atualização(ões)?`))) {
    return console.log(c.dim("\n  Cancelado.\n"));
  }
  for (const f of [...tplNew, ...tplChanged]) copyTemplate(f);
  for (const e of [...extNew, ...extChanged]) writeOut(e.rel, e.content);
  writeManifest(agents);
  console.log(c.green(`\n  ✓ Esteira atualizada para v${VERSION} (${news.length} novos, ${changes.length} atualizados).\n`));
  console.log(c.dim("  Rode /auditar e os testes para confirmar que tudo segue conforme.\n"));
}

// doctor — diagnóstico read-only de uma instalação existente. Não escreve nada; exit ≠ 0 se houver erro.
async function doctor() {
  console.log(c.bold("\n  spec-forge doctor") + c.dim(`  v${VERSION}\n`));
  console.log(`  Alvo: ${c.cyan(targetDir)}\n`);
  const problems = [];
  const warns = [];
  const ok = [];

  const manifest = readManifest();
  if (!manifest) {
    console.log(c.red("  ✗ Não é um projeto spec-forge (sem .spec-forge/manifest.json nem .claude/).\n"));
    process.exit(1);
  }
  const agents = manifest.agents || [];
  ok.push(`manifest: v${manifest.version || "—"}, clientes [${agents.join(", ")}]`);

  // 1. Versão do manifest vs. pacote.
  if (manifest.version && manifest.version !== VERSION && manifest.version !== "—")
    warns.push(`manifest v${manifest.version} ≠ pacote v${VERSION} — considere rodar 'update'.`);

  // 2. Skills canônicas presentes e com frontmatter name/description.
  const canonSkills = readSkills();
  for (const { name, raw } of canonSkills) {
    if (agents.includes("claude")) {
      const f = join(targetDir, ".claude", "skills", name, "SKILL.md");
      if (!existsSync(f)) { problems.push(`skill faltando para Claude: ${name}`); continue; }
    }
    const { name: fmName, description } = parseSkill(raw);
    if (!fmName) warns.push(`skill '${name}' sem 'name' no frontmatter (canônico).`);
    if (!description) warns.push(`skill '${name}' sem 'description' no frontmatter (canônico).`);
  }
  ok.push(`${canonSkills.length} skills canônicas verificadas`);

  // 3. Coerência das views: cada cliente do manifest tem seu arquivo de instruções + comandos.
  for (const id of agents) {
    if (id === "claude") {
      for (const p of ["CLAUDE.md", ".claude/settings.json"])
        if (!existsSync(join(targetDir, p))) problems.push(`Claude: arquivo esperado ausente — ${p}`);
      continue;
    }
    const a = ADAPTERS[id];
    if (!a) { warns.push(`cliente desconhecido no manifest: ${id}`); continue; }
    if (!existsSync(join(targetDir, a.instructions.to)))
      problems.push(`${a.label}: instruções ausentes — ${a.instructions.to} (rode 'update').`);
    const sample = canonSkills[0];
    if (sample) {
      const rel = a.skills.layout === "skill-dir"
        ? `${a.skills.dir}/${sample.name}/SKILL.md`
        : `${a.skills.dir}/${sample.name}.${a.skills.ext}`;
      if (!existsSync(join(targetDir, rel)))
        problems.push(`${a.label}: comandos ausentes — ex. ${rel} (rode 'update').`);
    }
  }

  // 4. Docs de contexto base presentes.
  for (const p of ["docs/STATE.md", "docs/constitution.md", "README.md"])
    if (!existsSync(join(targetDir, p))) warns.push(`doc esperado ausente: ${p}`);

  ok.forEach((m) => console.log(c.green(`  ✓ ${m}`)));
  warns.forEach((m) => console.log(c.yellow(`  ! ${m}`)));
  problems.forEach((m) => console.log(c.red(`  ✗ ${m}`)));
  console.log("");
  if (problems.length) {
    console.log(c.red(`  Diagnóstico: ${problems.length} problema(s), ${warns.length} aviso(s).\n`));
    process.exit(1);
  }
  console.log(c.green(`  ✓ Instalação saudável${warns.length ? ` (${warns.length} aviso[s])` : ""}.\n`));
}

(async () => {
  if (!existsSync(TEMPLATE_DIR)) {
    console.error(c.yellow("Template não encontrado. Pacote corrompido?"));
    process.exit(1);
  }
  if (cmd === "update") await update();
  else if (cmd === "doctor") await doctor();
  else await init();
})().catch((e) => { console.error(e); process.exit(1); });
