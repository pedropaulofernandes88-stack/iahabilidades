#!/usr/bin/env node
// audit-esteira — verifica a conformidade estrutural da esteira (read-only).
//
// Checa:
//   • docs *.md (fora de _templates) têm frontmatter com name + description + alwaysApply.
//   • skills .claude/skills/*/SKILL.md têm name + description (sem alwaysApply).
//   • links markdown relativos resolvem para arquivos existentes.
//   • cada spec.md tem ao menos um AC e um tasks.md ao lado.
//
// Uso: node scripts/audit-esteira.mjs   (exit ≠ 0 se houver erro)

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, dirname, resolve } from "node:path";

const ROOT = process.cwd();
const c = { green: (s) => `\x1b[32m${s}\x1b[0m`, red: (s) => `\x1b[31m${s}\x1b[0m`,
  yellow: (s) => `\x1b[33m${s}\x1b[0m`, dim: (s) => `\x1b[2m${s}\x1b[0m`, bold: (s) => `\x1b[1m${s}\x1b[0m` };
const IGNORE = new Set(["node_modules", ".git", ".tmp", "dist", "build", "coverage"]);
const errors = [];
const warns = [];

function walk(dir, hit = []) {
  if (!existsSync(dir)) return hit;
  for (const name of readdirSync(dir)) {
    if (IGNORE.has(name)) continue;
    const full = join(dir, name);
    (statSync(full).isDirectory() ? walk(full, hit) : hit.push(full));
  }
  return hit;
}

function frontmatter(text) {
  if (!text.startsWith("---")) return null;
  const end = text.indexOf("\n---", 3);
  if (end === -1) return null;
  const fm = text.slice(3, end);
  const get = (k) => (fm.match(new RegExp(`^\\s*${k}\\s*:\\s*(.+)$`, "m")) || [])[1];
  return { name: get("name"), description: get("description"), alwaysApply: get("alwaysApply") };
}

const all = walk(ROOT);
const rel = (f) => relative(ROOT, f).replace(/\\/g, "/");

// 1. Frontmatter dos docs (fora de _templates e fora de specs/quick).
for (const f of all.filter((f) => f.endsWith(".md"))) {
  const r = rel(f);
  if (!r.startsWith("docs/")) continue;
  if (r.includes("/_templates/") || r.includes("/adr/")) continue;
  const fm = frontmatter(readFileSync(f, "utf8"));
  if (!fm) { errors.push(`${r}: sem frontmatter (name/description/alwaysApply).`); continue; }
  if (!fm.name) errors.push(`${r}: frontmatter sem 'name'.`);
  if (!fm.description) errors.push(`${r}: frontmatter sem 'description'.`);
  if (fm.alwaysApply === undefined) warns.push(`${r}: frontmatter sem 'alwaysApply'.`);
}

// 2. Skills.
const skillsDir = join(ROOT, ".claude", "skills");
if (existsSync(skillsDir)) {
  for (const name of readdirSync(skillsDir)) {
    const f = join(skillsDir, name, "SKILL.md");
    if (!existsSync(f)) { errors.push(`skill '${name}' sem SKILL.md.`); continue; }
    const fm = frontmatter(readFileSync(f, "utf8"));
    if (!fm || !fm.name) errors.push(`.claude/skills/${name}/SKILL.md: sem 'name'.`);
    if (!fm || !fm.description) errors.push(`.claude/skills/${name}/SKILL.md: sem 'description'.`);
  }
}

// 3. Links markdown relativos (só nas FONTES; views geradas por cliente são derivadas — não checadas).
const GENERATED = /^(\.agents|\.cursor|\.gemini|\.windsurf|\.github\/prompts)\//;
const LINK = /\[[^\]]*\]\(([^)]+)\)/g;
for (const f of all.filter((f) => f.endsWith(".md"))) {
  if (GENERATED.test(rel(f))) continue;
  const text = readFileSync(f, "utf8");
  for (const m of text.matchAll(LINK)) {
    let target = m[1].trim();
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    target = target.split("#")[0];
    if (!target) continue;
    const resolved = resolve(dirname(f), target);
    if (!existsSync(resolved)) errors.push(`${rel(f)}: link quebrado → ${m[1]}`);
  }
}

// 4. Specs: AC + tasks.md.
const specsDir = join(ROOT, "specs");
if (existsSync(specsDir)) {
  for (const name of readdirSync(specsDir).filter((n) => /^\d{4}-/.test(n))) {
    const base = join(specsDir, name);
    const spec = join(base, "spec.md");
    if (!existsSync(spec)) { errors.push(`specs/${name}: sem spec.md.`); continue; }
    if (!/\bAC-\d+\b/.test(readFileSync(spec, "utf8"))) errors.push(`specs/${name}/spec.md: nenhum AC-N.`);
    if (!existsSync(join(base, "tasks.md"))) errors.push(`specs/${name}: sem tasks.md.`);
  }
}

console.log(c.bold("\n  Auditoria da esteira\n"));
warns.forEach((w) => console.log(c.yellow(`  ! ${w}`)));
errors.forEach((e) => console.log(c.red(`  ✗ ${e}`)));
if (errors.length) {
  console.log(c.red(`\n  ${errors.length} erro(s), ${warns.length} aviso(s).\n`));
  process.exit(1);
}
console.log(c.green(`  ✓ Esteira conforme${warns.length ? ` (${warns.length} aviso[s])` : ""}.\n`));
