---
name: metrics
description: Métricas de entrega DORA (Lead Time, Deployment Frequency, Change Failure Rate, MTTR) + Throughput, com como medir a partir de git/PRs. Puxe sob demanda em /metricas ou retrospectivas.
alwaysApply: false
---

# Métricas de entrega (DORA + fluxo)

> Mantido por `/metricas`. Mede a **saúde do fluxo**, não a produtividade individual. As 4 chaves DORA
> são o núcleo; Throughput e Lead Time de fluxo complementam. Meça com o que já existe (git, PRs, CI).

## As 4 chaves DORA

| Métrica | O que mede | Como medir aqui | Faixa de referência |
|---|---|---|---|
| **Lead Time for Changes** | commit → produção | mediana de `merge/deploy_time − first_commit_time` por mudança | Elite < 1 dia |
| **Deployment Frequency** | com que frequência entregamos | nº de deploys/releases por período (tags, releases, pipeline) | Elite: on-demand/diário |
| **Change Failure Rate** | % de mudanças que causam falha | `deploys c/ incidente|rollback ÷ total de deploys` | Elite: 0–15% |
| **MTTR** (Time to Restore) | tempo para restaurar após falha | mediana de `incident_resolved − incident_started` | Elite < 1 hora |

## Fluxo (complementares)
- **Throughput** — PRs/features entregues por semana (conte merges com label de feature).
- **Lead Time de fluxo** — `spec aberta → feature em produção` (data da pasta `specs/NNNN-*` → deploy).
- **WIP** — features em andamento simultâneas (limite baixo = fluxo mais saudável).

## De onde vêm os dados (sem ferramenta paga)
- **Git:** `git log` para timestamps de commit/merge e tags de release.
- **PRs:** API do GitHub/GitLab para abertura/merge, labels e reverts.
- **CI:** duração e status dos jobs de `esteira.yml`.
- **Incidentes:** issues com label `incident` (início/fim) → Change Failure Rate e MTTR.

## Como ler
- Olhe **tendência**, não valor absoluto isolado. Estabilidade (CFR/MTTR) e velocidade (Lead Time/
  Deploy Freq) andam **juntas** em times saudáveis — não troque uma pela outra.
- Métrica piorando vira item de retro com **um experimento** (não uma meta de vaidade).

## Snapshot (preencha em `/metricas`)
| Período | Lead Time | Deploy Freq | CFR | MTTR | Throughput |
|---|---|---|---|---|---|
| _aaaa-Qn_ | | | | | |
