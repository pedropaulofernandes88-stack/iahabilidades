#!/usr/bin/env node
// validate-mermaid — sanidade dos blocos ```mermaid``` nos .md (sem dependências).
//
// Não renderiza (isso é trabalho do mermaid-cli, opcional); faz checagens estruturais baratas que
// pegam os erros mais comuns: bloco vazio, fence não fechada, tipo de diagrama desconhecido,
// e setas obviamente quebradas. Roda na CI como gate rápido.
//
// Uso: node scripts/validate-mermaid.mjs   (exit ≠ 0 se houver erro)

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const c = { green: (s) => `\x1b[32m${s}\x1b[0m`, red: (s) => `\x1b[31m${s}\x1b[0m`,
  dim: (s) => `\x1b[2m${s}\x1b[0m`, bold: (s) => `\x1b[1m${s}\x1b[0m` };
const IGNORE = new Set(["node_modules", ".git", ".tmp", "dist", "build", "coverage"]);
const KNOWN = ["graph", "flowchart", "sequenceDiagram", "classDiagram", "stateDiagram",
  "stateDiagram-v2", "erDiagram", "journey", "gantt", "pie", "mindmap", "timeline", "C4Context"];
const errors = [];
let blocks = 0;

function walk(dir, hit = []) {
  if (!existsSync(dir)) return hit;
  for (const name of readdirSync(dir)) {
    if (IGNORE.has(name)) continue;
    const full = join(dir, name);
    (statSync(full).isDirectory() ? walk(full, hit) : hit.push(full));
  }
  return hit;
}

for (const f of walk(ROOT).filter((f) => f.endsWith(".md"))) {
  const lines = readFileSync(f, "utf8").split(/\r?\n/);
  const r = relative(ROOT, f).replace(/\\/g, "/");
  let open = false, body = [], start = 0;
  lines.forEach((line, i) => {
    if (!open && /^```mermaid\s*$/.test(line)) { open = true; body = []; start = i + 1; return; }
    if (open && /^```\s*$/.test(line)) {
      open = false; blocks++;
      const content = body.join("\n").trim();
      if (!content) { errors.push(`${r}:${start} bloco mermaid vazio.`); return; }
      const first = content.split(/\s+/)[0];
      if (!KNOWN.some((k) => content.startsWith(k))) errors.push(`${r}:${start} tipo de diagrama desconhecido: '${first}'.`);
      if (/--\s+>/.test(content) || /-\s+->/.test(content)) errors.push(`${r}:${start} seta possivelmente quebrada (espaço no meio de '-->').`);
      return;
    }
    if (open) body.push(line);
  });
  if (open) errors.push(`${r}: bloco \`\`\`mermaid não foi fechado.`);
}

console.log(c.bold("\n  Validação de Mermaid\n"));
errors.forEach((e) => console.log(c.red(`  ✗ ${e}`)));
if (errors.length) { console.log(c.red(`\n  ${errors.length} problema(s) em ${blocks} bloco(s).\n`)); process.exit(1); }
console.log(c.green(`  ✓ ${blocks} bloco(s) mermaid ok.\n`));
