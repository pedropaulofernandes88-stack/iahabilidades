---
name: metricas
description: Use para medir a saúde de entrega com as 4 chaves DORA (Lead Time, Deployment Frequency, Change Failure Rate, MTTR) + Throughput, a partir de git/PRs/CI. Atualiza docs/engineering/metrics.md. Acione com /metricas.
---

# Skill: Métricas (DORA + fluxo)

Mede a **saúde do fluxo de entrega**, não a produtividade individual. As 4 chaves DORA são o núcleo;
olhe **tendência**, não número isolado. Estabilidade e velocidade andam juntas em times saudáveis.

## Princípios
- Meça com o que já existe (git, PRs, CI) — sem ferramenta paga.
- Métrica não é meta de vaidade: piorou → vira **um experimento** na retro, não uma pressão.

## Fase 1 — Coletar
- **Lead Time for Changes:** `git log` → mediana de (merge/deploy − primeiro commit) por mudança.
- **Deployment Frequency:** nº de releases/deploys por período (tags, releases, pipeline).
- **Change Failure Rate:** deploys com incidente/rollback ÷ total (issues label `incident`, reverts).
- **MTTR:** mediana de (incidente resolvido − iniciado).
- **Throughput / Lead Time de fluxo:** PRs de feature por semana; `specs/NNNN-*` aberta → produção.

## Fase 2 — Registrar
Atualize a tabela snapshot em `docs/engineering/metrics.md` (período × as 5 métricas).

## Fase 3 — Ler e agir
Aponte a tendência de cada métrica e **uma** ação de melhoria por métrica que regrediu. Atualize `STATE.md`.
