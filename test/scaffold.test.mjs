// Teste de integração — scaffolda para um tmp e valida a saída de cada cliente.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, existsSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const CLI = resolve(__dirname, "..", "bin", "cli.mjs");
let dir;

const run = (...args) => execFileSync(process.execPath, [CLI, ...args], { encoding: "utf8" });

before(() => { dir = mkdtempSync(join(tmpdir(), "spec-forge-")); });
after(() => { if (dir && existsSync(dir)) rmSync(dir, { recursive: true, force: true }); });

test("init --all gera o layout do Claude + as views dos 5 clientes extras", () => {
  run(dir, "--all", "--force", "--yes");
  // Claude (canônico)
  for (const f of ["CLAUDE.md", ".claude/settings.json", ".claude/hooks/load-context.mjs",
    ".claude/skills/nova-feature/SKILL.md", "docs/constitution.md", "README.md",
    "specs/0001-exemplo-cota-de-uso/spec.md", "scripts/trace-matrix.mjs"])
    assert.ok(existsSync(join(dir, f)), `faltou ${f}`);
  // Views dos extras
  for (const f of ["AGENTS.md", ".agents/skills/nova-feature/SKILL.md",
    ".cursor/rules/sdd.mdc", ".cursor/commands/nova-feature.md",
    ".github/copilot-instructions.md", ".github/prompts/nova-feature.prompt.md",
    "GEMINI.md", ".gemini/commands/nova-feature.toml",
    ".windsurf/rules/sdd.md", ".windsurf/workflows/nova-feature.md"])
    assert.ok(existsSync(join(dir, f)), `faltou view ${f}`);
});

test("manifest registra versão e os 6 clientes", () => {
  const m = JSON.parse(readFileSync(join(dir, ".spec-forge", "manifest.json"), "utf8"));
  assert.equal(m.agents.length, 6);
  assert.ok(m.agents.includes("claude") && m.agents.includes("windsurf"));
  assert.match(m.version, /\d+\.\d+\.\d+/);
});

test("AGENTS.md (codex) não tem frontmatter e reaponta refs de skills", () => {
  const agents = readFileSync(join(dir, "AGENTS.md"), "utf8");
  assert.ok(!agents.startsWith("---"));
  assert.ok(!agents.includes(".claude/skills"));
  assert.ok(agents.includes(".agents/skills"));
});

test("doctor reporta instalação saudável (exit 0)", () => {
  const out = run("doctor", dir);
  assert.match(out, /Instalação saudável/);
});

test("init headless sem clientes falha com mensagem", () => {
  const d2 = mkdtempSync(join(tmpdir(), "spec-forge-2-"));
  try {
    assert.throws(() => execFileSync(process.execPath, [CLI, d2, "--yes"], { encoding: "utf8" }));
  } finally { rmSync(d2, { recursive: true, force: true }); }
});

test("agente só (--agent=cursor) não grava o layout do Claude", () => {
  const d3 = mkdtempSync(join(tmpdir(), "spec-forge-3-"));
  try {
    run(d3, "--agent=cursor", "--force", "--yes");
    assert.ok(existsSync(join(d3, ".cursor/rules/sdd.mdc")));
    assert.ok(!existsSync(join(d3, "CLAUDE.md")));
    assert.ok(!existsSync(join(d3, ".claude")));
    // docs/specs compartilhados continuam vindo
    assert.ok(existsSync(join(d3, "docs/constitution.md")));
  } finally { rmSync(d3, { recursive: true, force: true }); }
});
