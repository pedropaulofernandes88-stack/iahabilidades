---
name: integrations
description: Inventário de integrações e MCPs do time — servidor, conta validada, quem consome. Gerado por /integracoes. Puxe sob demanda ao usar ou rotear um MCP.
alwaysApply: false
---

# Integrações e MCPs

> Gerado/mantido por `/integracoes`. Espelha a tabela do `CLAUDE.md`. Conexão ativa **não** autoriza
> uso — registre a **conta/workspace validada** e reconfirme antes de qualquer escrita.

| MCP (`mcp__<servidor>__*`) | Conta/workspace validada | Escopo (lê/escreve) | Skills que consomem |
|---|---|---|---|
| | | | |

## Fluxo de validação
1. Conectar o servidor MCP na sessão.
2. Ler **qual conta/workspace** a conexão aponta e registrar acima.
3. Marcar o escopo (somente leitura vs. escreve) e quem usa.
4. Antes de escrever (criar issue, publicar) → reconfirmar destino.
