---
name: handoff
description: Use para pausar ou retomar o trabalho com segurança — escreve/lê docs/STATE.md (em andamento, próximo passo, decisões, bloqueios) para que a próxima sessão (ou pessoa) continue sem perder contexto. Acione com /handoff.
---

# Skill: Handoff (pausar/retomar)

Mantém a **memória de trabalho** entre sessões no `docs/STATE.md`. STATE é volátil (estado do
trabalho); decisão durável vai para ADR. Não confunda os dois.

## Ao PAUSAR
Atualize `docs/STATE.md`:
1. **Em andamento** — o que está sendo feito e onde parou (arquivo/spec ativa).
2. **Próximo passo** — a primeira ação concreta de quem retomar.
3. **Decisões recentes** — o "porquê" do que mudou (o irreversível vira ADR, não fica só aqui).
4. **Bloqueios/pendências** — o que trava e o que falta (ex.: MCP não conectado, dúvida na spec).
5. **TODOs soltos** — itens que não couberam numa task.

Se for repo git e o usuário quiser, ofereça um commit do estado.

## Ao RETOMAR
1. Leia `docs/STATE.md` (o hook `SessionStart` já injeta o contexto base).
2. Confirme a spec ativa em `specs/NNNN-*` e o próximo passo.
3. Siga do "próximo passo"; se ele estiver vago, abra com `/clarificar`.

## Critério de conclusão
Quem retomar consegue continuar **sem perguntar nada** — o STATE responde "onde estamos" e "o que fazer agora".
