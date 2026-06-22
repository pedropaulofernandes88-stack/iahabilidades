---
name: clarificar
description: Use para sabatinar um plano, design ou spec ambíguo antes de codar — uma pergunta por vez, caminhando a árvore de decisões. Ideal quando a ambiguidade é profunda e ramificada (uma decisão depende da outra). Acione com /clarificar.
---

# Skill: Clarificar (sabatina)

Entreviste **implacavelmente** sobre cada aspecto do plano/design/spec até chegar a um entendimento
compartilhado. Caminhe cada ramo da árvore de decisões, resolvendo as dependências **uma a uma**.

## As regras da sabatina
- **Uma pergunta por vez.** Espere a resposta antes da próxima — várias perguntas juntas confundem.
- **Para cada pergunta, ofereça sua resposta recomendada** (e o porquê). O usuário corrige; você não
  empurra trabalho de decisão para ele à toa.
- **Explore antes de perguntar.** Se a pergunta pode ser respondida lendo o codebase/docs, **leia em
  vez de perguntar**. Só pergunte o que o código não responde.
- **Caminhe a árvore.** Comece pela decisão que destrava as outras; cada resposta poda ramos e abre os
  próximos. Não pule para folhas antes da raiz.
- **Pare quando fechar.** O critério de conclusão é: nenhum "como deveria se comportar quando…" em
  aberto que mude a spec ou o design.

## Fluxo
1. **Enquadre** o que está ambíguo (spec, design, escopo) e liste os ramos de decisão em aberto.
2. **Sabatine** ramo a ramo, uma pergunta de cada vez, sempre com recomendação.
3. **Feche** registrando as decisões no artefato certo: AC/borda na `spec.md`, trade-off no `design.md`,
   decisão irreversível em ADR, termo no `glossary.md`.
4. **Devolva** o entendimento consolidado para quem chamou (geralmente `/nova-feature`).
