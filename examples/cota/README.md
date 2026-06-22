# Exemplo: Cota de uso (esteira ponta a ponta)

Mostra o fluxo SDD completo numa feature minúscula: **spec → tasks → código em camadas → testes por
AC → rastreabilidade verde**.

```
examples/cota/
├── specs/0001-cota-de-uso/{spec,tasks}.md   # contrato (AC-1, AC-2) + quebra de tasks
└── src/
    ├── domain/cota.mjs                       # value object puro (sem I/O)
    └── domain/cota.test.mjs                  # testes nomeando [AC-1] e [AC-2]
```

Rode os testes a partir desta pasta:

```bash
node --test
```

E a rastreabilidade (todo AC tem task + teste):

```bash
node ../../template/scripts/trace-matrix.mjs --strict
```

> No `domain/`, a regra de cota é pura e testável sem framework nem I/O — exatamente a regra de camadas
> de `interfaces → application → domain ← infrastructure`.
