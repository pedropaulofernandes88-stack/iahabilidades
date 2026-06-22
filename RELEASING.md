# Publicando o `@pedropaulo/spec-forge`

Checklist para cortar uma versão no npm.

1. **Verde local**
   ```bash
   node --test                 # suíte do CLI (adapters + scaffold)
   npm run test:scaffold       # gera um scaffold completo em .tmp-scaffold-test
   node bin/cli.mjs doctor .tmp-scaffold-test   # diagnóstico verde
   npm pack --dry-run          # confere o conteúdo do tarball (só bin/, template/, README, LICENSE)
   ```
2. **Bump de versão** — `npm version patch|minor|major` (atualiza `package.json` e cria a tag git).
3. **Login** — `npm login` (escopo `@pedropaulo`, acesso público já está em `publishConfig`).
4. **Publicar** — `npm publish`. O `prepublishOnly` roda os testes + um scaffold de fumaça antes.
5. **Push** — `git push && git push --tags`.

## Compatibilidade
- Sem dependências de runtime (só `node:*`). `engines.node >= 18`. ESM (`type: module`).
- `update` preserva docs/specs do usuário; só toca a "maquinaria" (skills, hooks, scripts, workflow, views).
- Toda mudança em `bin/adapters.mjs` deve vir com teste em `test/adapters.test.mjs`.
