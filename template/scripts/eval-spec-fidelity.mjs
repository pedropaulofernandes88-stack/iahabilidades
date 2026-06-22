#!/usr/bin/env node
// eval-spec-fidelity — mede a fidelidade spec→código de forma barata e determinística.
//
// Não "entende" código; cruza sinais objetivos para dar um score por feature:
//   • todo AC referenciado em tasks.md?            (planejamento)
//   • todo AC referenciado em algum teste?         (verificação)
//   • status das tasks (done/doing/todo)            (progresso)
//   • SPEC_DEVIATION pendente no código?            (dívida de fidelidade)
// Imprime um placar e (com --strict) falha se a fidelidade média < limite.
//
// Uso: node scripts/eval-spec-fidelity.mjs [--strict] [--min=0.8]

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const STRICT = process.argv.includes("--strict");
const MIN = Number((process.argv.find((a) => a.startsWith("--min=")) || "--min=0.8").split("=")[1]);
const c = { green: (s) => `\x1b[32m${s}\x1b[0m`, red: (s) => `\x1b[31m${s}\x1b[0m`,
  yellow: (s) => `\x1b[33m${s}\x1b[0m`, dim: (s) => `\x1b[2m${s}\x1b[0m`, bold: (s) => `\x1b[1m${s}\x1b[0m` };
const IGNORE = new Set(["node_modules", ".git", ".tmp", "dist", "build", "coverage"]);
const TEST_FILE = /(\.test\.|\.spec\.|_test\.|(^|[\\/])tests?[\\/])/i;
const AC_DEF = /^#{2,6}\s*\**\s*(AC-\d+)\b/gim;
const AC_REF = /\bAC-\d+\b/g;

function walk(dir, hit = []) {
  if (!existsSync(dir)) return hit;
  for (const name of readdirSync(dir)) {
    if (IGNORE.has(name)) continue;
    const full = join(dir, name);
    (statSync(full).isDirectory() ? walk(full, hit) : hit.push(full));
  }
  return hit;
}
const matchAll = (t, re) => [...t.matchAll(re)].map((m) => m[1] ?? m[0]);
const uniq = (a) => [...new Set(a)];

const all = walk(ROOT);
const testAcs = new Set();
for (const f of all.filter((f) => TEST_FILE.test(relative(ROOT, f))))
  for (const ac of matchAll(readFileSync(f, "utf8"), AC_REF)) testAcs.add(ac);
const deviations = all.filter((f) => /\.(mjs|js|ts|tsx|jsx|py|go|rb|java|cs)$/.test(f))
  .reduce((n, f) => n + (readFileSync(f, "utf8").match(/SPEC_DEVIATION/g) || []).length, 0);

const specsDir = join(ROOT, "specs");
const specDirs = existsSync(specsDir)
  ? readdirSync(specsDir).filter((n) => /^\d{4}-/.test(n) && existsSync(join(specsDir, n, "spec.md"))) : [];

console.log(c.bold("\n  Eval de fidelidade spec→código\n"));
let sum = 0, count = 0;
for (const dir of specDirs) {
  const base = join(specsDir, dir);
  const acs = uniq(matchAll(readFileSync(join(base, "spec.md"), "utf8"), AC_DEF));
  if (!acs.length) { console.log(`  ${dir} ${c.dim("(sem AC)")}`); continue; }
  const tasks = existsSync(join(base, "tasks.md")) ? readFileSync(join(base, "tasks.md"), "utf8") : "";
  const inTasks = new Set(matchAll(tasks, AC_REF));
  const planned = acs.filter((a) => inTasks.has(a)).length / acs.length;
  const verified = acs.filter((a) => testAcs.has(a)).length / acs.length;
  const score = planned * 0.5 + verified * 0.5;
  sum += score; count++;
  const pct = (n) => `${Math.round(n * 100)}%`;
  const col = score >= MIN ? c.green : score >= 0.5 ? c.yellow : c.red;
  console.log(`  ${dir.padEnd(28)} ${col(pct(score))}  ${c.dim(`plan ${pct(planned)} · verif ${pct(verified)}`)}`);
}
const avg = count ? sum / count : 1;
console.log("");
if (deviations) console.log(c.yellow(`  ! ${deviations} marca(s) SPEC_DEVIATION no código.`));
console.log(c.dim(`  Fidelidade média: ${Math.round(avg * 100)}% (mínimo ${Math.round(MIN * 100)}%)\n`));

if (STRICT && avg < MIN) { console.log(c.red(`  ✗ Abaixo do mínimo (--strict).\n`)); process.exit(1); }
console.log(c.green("  ✓ Eval concluído.\n"));
