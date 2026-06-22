# Contribuindo

O spec-forge segue a própria filosofia: mudança rastreável, gates verdes, contexto enxuto.

## Rodar localmente

```bash
git clone <repo> && cd spec-forge
node --test                 # 19 testes (adapters + scaffold) — sem instalar nada
npm run test:scaffold       # gera um scaffold completo em .tmp-scaffold-test
node bin/cli.mjs doctor .tmp-scaffold-test
```

Sem `npm install`: o pacote não tem dependências de runtime nem de dev (usa só `node:*` e `node:test`).

## Onde mexer

| Quero… | Edite… |
|---|---|
| mudar o conteúdo das skills/docs | `template/` (a **fonte canônica**) |
| adicionar/alterar um cliente de IA | `bin/adapters.mjs` (+ teste em `test/adapters.test.mjs`) |
| mudar o comportamento do CLI | `bin/cli.mjs` (+ teste em `test/scaffold.test.mjs`) |
| ajustar um gate da esteira | `template/scripts/*.mjs` |

> **Regra de ouro:** o Claude é a fonte. Nunca edite uma view gerada (`AGENTS.md`, `.cursor/`, …) — ela
> é recriada a partir de `template/CLAUDE.md` e dos `SKILL.md`.

## Padrões de skill (writing-great-skills)

Ao escrever um `SKILL.md`, busque **determinismo**: o agente seguir o mesmo processo a cada execução.
- **Description = gatilho.** Front-load a palavra-chave; um gatilho por uso distinto.
- **Critério de conclusão checável** ao fim de cada passo (feito/não-feito claro).
- **Caça no-ops:** se a linha não muda o comportamento versus o default do modelo, corte.
- **Leading words:** ancore comportamento em conceitos compactos (*tracer bullet*, *sabatina*, *red/green*).
- **Progressive disclosure:** referência longa vai para um arquivo-irmão linkado, não no corpo.

## Checklist de PR

- [ ] `node --test` verde.
- [ ] Mexeu em `adapters.mjs`/`cli.mjs`? Veio com teste.
- [ ] Mexeu no `template/`? `npm run test:scaffold` + `doctor` verdes.
- [ ] Atualizou a doc afetada (README/ARCHITECTURE) se o comportamento mudou.

## Publicação

Mantenedor: ver **[RELEASING.md](RELEASING.md)**.
