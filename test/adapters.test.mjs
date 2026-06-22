// Testes unitários dos adapters — node:test, sem dependências.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ADAPTERS, ALL_AGENTS, EXTRA_AGENTS, isValidAgent,
  stripFrontmatter, parseSkill, emitInstructions, emitFor,
} from "../bin/adapters.mjs";

const SKILL = `---
name: exemplo
description: faz algo. Acione com /exemplo.
---

# Corpo
Conteúdo com refs a .claude/skills aqui.
`;

test("ALL_AGENTS começa pelo Claude canônico e tem os 6 clientes", () => {
  assert.equal(ALL_AGENTS[0].id, "claude");
  assert.equal(ALL_AGENTS[0].canonical, true);
  assert.deepEqual(ALL_AGENTS.map((a) => a.id), ["claude", "codex", "cursor", "copilot", "gemini", "windsurf"]);
});

test("EXTRA_AGENTS exclui o Claude", () => {
  assert.ok(!EXTRA_AGENTS.some((a) => a.id === "claude"));
  assert.equal(EXTRA_AGENTS.length, 5);
});

test("isValidAgent valida ids conhecidos e rejeita o resto", () => {
  assert.ok(isValidAgent("cursor"));
  assert.ok(!isValidAgent("vscode"));
});

test("stripFrontmatter remove o bloco YAML", () => {
  const body = stripFrontmatter(SKILL);
  assert.ok(!body.includes("name: exemplo"));
  assert.ok(body.startsWith("# Corpo"));
});

test("stripFrontmatter é no-op sem frontmatter", () => {
  assert.equal(stripFrontmatter("# Só corpo"), "# Só corpo");
});

test("parseSkill extrai name e description", () => {
  const { name, description, body } = parseSkill(SKILL);
  assert.equal(name, "exemplo");
  assert.match(description, /Acione com \/exemplo/);
  assert.ok(body.startsWith("# Corpo"));
});

test("emitInstructions reaponta refs de skills para o dir do adapter", () => {
  const out = emitInstructions(ADAPTERS.codex, "veja .claude/skills/x");
  assert.ok(out.includes(".agents/skills/x"));
  assert.ok(!out.includes(".claude/skills"));
});

test("emitFor (codex) gera AGENTS.md + skills em layout skill-dir verbatim", () => {
  const files = emitFor(ADAPTERS.codex, "instr .claude/skills", [{ name: "exemplo", raw: SKILL }]);
  const rels = files.map((f) => f.rel);
  assert.ok(rels.includes("AGENTS.md"));
  assert.ok(rels.includes(".agents/skills/exemplo/SKILL.md"));
  const skillFile = files.find((f) => f.rel.endsWith("SKILL.md"));
  assert.equal(skillFile.content, SKILL); // verbatim
});

test("emitFor (gemini) transforma skill em TOML válido com description e prompt", () => {
  const files = emitFor(ADAPTERS.gemini, "instr", [{ name: "exemplo", raw: SKILL }]);
  const toml = files.find((f) => f.rel.endsWith(".toml")).content;
  assert.match(toml, /^description = "faz algo\. Acione com \/exemplo\."/m);
  assert.match(toml, /prompt = """/);
  assert.ok(toml.includes("# Corpo"));
});

test("emitFor (cursor) usa .mdc nas instruções e .md flat nos comandos", () => {
  const files = emitFor(ADAPTERS.cursor, "instr", [{ name: "exemplo", raw: SKILL }]);
  assert.ok(files.some((f) => f.rel === ".cursor/rules/sdd.mdc"));
  assert.ok(files.some((f) => f.rel === ".cursor/commands/exemplo.md"));
});

test("cursor mantém frontmatter nas instruções; copilot/gemini/windsurf removem", () => {
  assert.equal(ADAPTERS.cursor.instructions.frontmatter, "keep");
  for (const id of ["copilot", "gemini", "windsurf", "codex"])
    assert.equal(ADAPTERS[id].instructions.frontmatter, "strip");
});
