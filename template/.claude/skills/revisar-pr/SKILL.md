---
name: revisar-pr
description: Use para revisar um PR/MR sob a ótica da esteira SDD — conformidade com a spec, rastreabilidade AC↔task↔teste, ADRs para decisões irreversíveis, docs vivas e gates verdes. Acione com /revisar-pr.
---

# Skill: Revisar PR (gate de conformidade SDD)

Revisão pela lente da esteira: o PR é **fiel à spec** e **rastreável**? Foco em conformidade, não em
estilo (isso é do linter).

## Princípios
- A spec é o contrato. O PR não pode entregar além do escopo nem contrariar a `constitution.md`.
- Evidência > opinião: peça relatório de teste/cobertura no PR, não "confie em mim".

## Checklist
1. **Spec ↔ código:** o PR aponta a `spec.md` da feature? Implementa exatamente os AC (nem mais)?
2. **Rastreabilidade:** todo AC tocado tem teste `[AC-N]` verde? Rode/peça **`/rastrear`** (sem órfãos).
3. **Divergências:** algum `SPEC_DEVIATION` pendente sem resolução? Bloqueia.
4. **Decisões:** decisão difícil de reverter virou ADR imutável?
5. **Linguagem ubíqua:** termos novos no `glossary.md`? Nomes batem com o domínio?
6. **Camadas:** respeita `interfaces → application → domain ← infrastructure` (`src/README.md`)?
7. **Docs vivas:** `context-map`, diagramas e `STATE.md` atualizados se mudaram?
8. **Gates:** CI verde (auditoria, mermaid, rastreabilidade, fidelidade, testes)?

## Saída
Comente o PR com os achados agrupados por **bloqueante / sugestão**. Se for postar comentários inline
numa ferramenta conectada (GitHub/GitLab MCP), **confirme antes** (escrita outward-facing).
