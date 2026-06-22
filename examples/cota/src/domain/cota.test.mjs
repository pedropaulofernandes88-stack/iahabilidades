// Testes por critério de aceite — cada teste nomeia o id do AC (oráculo da spec).
import { test } from "node:test";
import assert from "node:assert/strict";
import { Cota } from "./cota.mjs";

test("[AC-1] permite uso dentro da cota e incrementa o consumo", () => {
  const cota = new Cota(100, 0);
  assert.equal(cota.registrarUso(), true);
  assert.equal(cota.consumo, 1);
});

test("[AC-2] bloqueia uso acima da cota e não incrementa", () => {
  const cota = new Cota(100, 100);
  assert.equal(cota.registrarUso(), false);
  assert.equal(cota.consumo, 100);
});
