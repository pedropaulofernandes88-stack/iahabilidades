---
name: diagrams
description: Diagramas de arquitetura em Mermaid (contexto, contêineres, fluxos). Puxe sob demanda ao explicar/alterar a arquitetura. Validado por scripts/validate-mermaid.mjs.
alwaysApply: false
---

# Diagramas (Mermaid)

> Mantido por `/diagramar`. Todo bloco ```mermaid``` é validado na CI (`scripts/validate-mermaid.mjs`).

## Contexto (nível 1)
```mermaid
graph TD
  User([Usuário]) --> System[Sistema]
  System --> Ext[(Serviço externo)]
```

## Contêineres (nível 2)
```mermaid
graph LR
  UI[Interface] --> App[Aplicação]
  App --> Dom[Domínio]
  Infra[Infraestrutura] --> Dom
```

> Mantenha o diagrama coerente com `src/` (regra de camadas) e com `overview.md`.
