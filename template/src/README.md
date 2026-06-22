# src/ — arquitetura em camadas (DDD tático)

A dependência aponta **só para dentro**. Nada no `domain/` conhece framework ou I/O.

```
interfaces → application → domain ← infrastructure
```

| Camada | Responsabilidade | Pode importar | Não pode |
|---|---|---|---|
| `domain/` | regras, entidades, value objects, eventos, **portas** | nada externo | framework, I/O, outras camadas |
| `application/` | casos de uso, orquestração | `domain/` | `infrastructure/`, `interfaces/` |
| `infrastructure/` | implementa as portas (repos, adapters, clients) | `domain/` | `interfaces/` |
| `interfaces/` | borda: API, CLI, UI, controllers | `application/`, `domain/` | — |

## Convenções
- Um teste por critério de aceite, nomeando o id: `it("[AC-1] ...", …)`.
- Termos de negócio: exatamente os do `docs/glossary.md`.
- Porta nova no domínio → implementação em `infrastructure/`, ligada por injeção em `interfaces/`.

> Estrutura sugerida — crie as pastas conforme a primeira feature pedir; não as crie vazias só por simetria.
