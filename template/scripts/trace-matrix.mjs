#!/usr/bin/env node
// trace-matrix — matriz de rastreabilidade AC ↔ task ↔ teste.
//
// Para cada spec (specs/NNNN-*/spec.md):
//   • extrai os AC definidos nos títulos "### AC-N — ..."
//   • cobertura de TASK: AC citados em tasks.md
//   • cobertura de TESTE: AC citados (como AC-N) em arquivos de teste do projeto
// Emite docs/traceability.json + um resumo no stdout.
//
// Gate (exit ≠ 0):
//   • SEMPRE falha se algum AC não tiver task (cobertura de task é obrigatória).
//   • Cobertura de teste é AVISO por padrão; com --strict (ou TRACE_STRICT=1) também falha.
//
// Uso: node scripts/trace-matrix.mjs [--strict] [--json-only]

import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const STRICT = process.argv.includes("--strict") || process.env.TRACE_STRICT === "1";
const JSON_ONLY = process.argv.includes("--json-only");

const c = {
  green: (s) => `\x1b[32m${s}\x1b[0m`, red: (s) => `\x1b[31m${s}\x1b[0m`,
  yellow: (s) => `\x1b[33m${s}\x1b[0m`, dim: (s) => `\x1b[2m${s}\x1b[0m`, bold: (s) => `\x1b[1m${s}\x1b[0m`,
};

const AC_DEF = /^#{2,6}\s*\**\s*(AC-\d+)\b/gim; // títulos "### AC-1 — ..."
const AC_REF = /\bAC-\d+\b/g;                    // qualquer menção AC-N
const TEST_FILE = /(\.test\.|\.spec\.|_test\.|(^|[\\/])tests?[\\/])/i;
const IGNORE_DIRS = new Set(["node_modules", ".git", ".tmp", "dist", "build", "coverage"]);

function walk(dir, hit = []) {
  if (!existsSync(dir)) return hit;
  for (const name of readdirSync(dir)) {
    if (IGNORE_DIRS.has(name)) continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, hit);
    else hit.push(full);
  }
  return hit;
}

const matchAll = (text, re) => [...text.matchAll(re)].map((m) => m[1] ?? m[0]);
const uniq = (a) => [...new Set(a)];

// 1. AC referenciados por arquivos de teste (em todo o projeto).
const testFiles = walk(ROOT).filter((f) => TEST_FILE.test(relative(ROOT, f)));
const acInTests = new Map(); // AC-N -> [arquivos]
for (const f of testFiles) {
  const text = readFileSync(f, "utf8");
  for (const ac of uniq(matchAll(text, AC_REF))) {
    if (!acInTests.has(ac)) acInTests.set(ac, []);
    acInTests.get(ac).push(relative(ROOT, f).replace(/\\/g, "/"));
  }
}

// 2. Specs.
const specsDir = join(ROOT, "specs");
const specDirs = existsSync(specsDir)
  ? readdirSync(specsDir).filter((n) => /^\d{4}-/.test(n) && existsSync(join(specsDir, n, "spec.md")))
  : [];

const report = { generatedAt: new Date().toISOString(), strict: STRICT, features: [] };
let orphanTasks = 0, orphanTests = 0, totalAc = 0;

for (const dir of specDirs) {
  const base = join(specsDir, dir);
  const spec = readFileSync(join(base, "spec.md"), "utf8");
  const acs = uniq(matchAll(spec, AC_DEF));
  const tasks = existsSync(join(base, "tasks.md")) ? readFileSync(join(base, "tasks.md"), "utf8") : "";
  const acInTasks = new Set(uniq(matchAll(tasks, AC_REF)));

  const rows = acs.map((ac) => {
    const hasTask = acInTasks.has(ac);
    const tests = acInTests.get(ac) || [];
    if (!hasTask) orphanTasks++;
    if (!tests.length) orphanTests++;
    totalAc++;
    return { ac, task: hasTask, tests };
  });
  report.features.push({ feature: dir, acs: acs, rows });
}

// 3. Persiste o JSON.
const outDir = join(ROOT, "docs");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "traceability.json"), JSON.stringify(report, null, 2) + "\n");

if (!JSON_ONLY) {
  console.log(c.bold("\n  Matriz de rastreabilidade") + c.dim("  (AC ↔ task ↔ teste)\n"));
  if (!specDirs.length) console.log(c.dim("  Nenhuma spec em specs/NNNN-*/ ainda.\n"));
  for (const f of report.features) {
    console.log(`  ${c.bold(f.feature)}`);
    if (!f.rows.length) { console.log(c.yellow("    (sem AC definidos — use títulos '### AC-N — ...')")); continue; }
    for (const r of f.rows) {
      const task = r.task ? c.green("task✓") : c.red("task✗");
      const test = r.tests.length ? c.green(`teste✓ (${r.tests.length})`) : c.yellow("teste∅");
      console.log(`    ${r.ac.padEnd(7)} ${task}  ${test}`);
    }
    console.log("");
  }
  console.log(c.dim(`  ${totalAc} AC · ${orphanTasks} sem task · ${orphanTests} sem teste`));
  console.log(c.dim(`  → docs/traceability.json\n`));
}

if (orphanTasks > 0) {
  console.log(c.red(`  ✗ ${orphanTasks} AC sem task — cobertura de task é obrigatória.\n`));
  process.exit(1);
}
if (orphanTests > 0) {
  if (STRICT) {
    console.log(c.red(`  ✗ ${orphanTests} AC sem teste (--strict).\n`));
    process.exit(1);
  }
  console.log(c.yellow(`  ! ${orphanTests} AC sem teste (aviso — use --strict para falhar).\n`));
}
if (!JSON_ONLY) console.log(c.green("  ✓ Rastreabilidade: todo AC tem task.\n"));
