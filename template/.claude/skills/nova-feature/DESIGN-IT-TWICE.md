# Projetar duas vezes (Design It Twice)

> Baseado em "Design It Twice" (John Ousterhout, *A Philosophy of Software Design*): **a sua primeira
> ideia raramente é a melhor.** Use no gate de `design.md` quando a interface central é incerta e cara
> de reverter. Não é para toda feature — só quando a escolha de interface domina o trade-off.

## Processo

### 1. Enquadre o problema
Antes de gerar desenhos, escreva (para o usuário) as **restrições** que qualquer interface precisa
satisfazer, as **dependências** envolvidas e um **esboço ilustrativo** de código só para concretizar as
restrições (não é proposta). O usuário lê enquanto você gera as alternativas.

### 2. Gere 2–3 desenhos radicalmente diferentes
Pode delegar a subagentes paralelos (contexto isolado), um por restrição:
- **Minimize a interface** — 1–3 pontos de entrada, máxima alavancagem por ponto.
- **Maximize flexibilidade** — muitos casos de uso e extensão.
- **Otimize o caso comum** — o default trivial para quem mais chama.
- (se cruza fronteira) **Ports & adapters** — isole a dependência externa atrás de uma porta.

Cada desenho devolve: interface (tipos, métodos, invariantes, erros) · exemplo de uso · o que esconde
atrás da costura · estratégia de dependência · trade-offs (onde a alavancagem é alta/fina).

### 3. Compare e recomende
Apresente um a um, depois contraste por **profundidade** (alavancagem na interface), **localidade**
(onde a mudança se concentra) e **posição da costura**. Seja **opinativo**: diga qual é o mais forte e
por quê; proponha um híbrido se elementos combinarem. O usuário quer uma leitura forte, não um menu.

> Decisão escolhida e o porquê das rejeitadas → registre no `design.md` (e ADR se for irreversível).
