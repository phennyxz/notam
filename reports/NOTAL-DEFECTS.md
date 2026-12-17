# Defeitos observados

Base: ae43d2a, NOTAL 0.1.0-alpha.1. Reprodução a partir de `notal/`: `npm run test:techniques`.

| ID | Origem | Entrada mínima | Esperado | Observado |
|---|---|---|---|---|
| TEC-01 | PARSER | `BPM120 R4 I(a) X(b) ix1 4c4` | intenção a e expressão b | expressão inválida |
| TEC-02 | PARSER | `BPM120 R4 I(a) i 4c4` | intenção a | expressão inválida |
| TEC-03 | PARSER | `BPM120 R4 I(a) i1 (4c4 i0 4d4 4e4)` | a, ausente, a | índice inválido |
| TEC-04 | PARSER / SEMANTIC | `BPM120 R4 I(a,b) i1 i2 4c4` | erro por seletores contraditórios | aceita, prevalece i2 |

Os quatro decorrem de regras normativas na seção de seletores de `docs/especificacao-v0.1.md`. Não foram corrigidos. Não há avaliação abrangente de diagnósticos; mensagens exibidas não demonstram linha e coluna completas.

## Rodada de correção I/X

Os casos TEC-01 a TEC-04 foram reexecutados sem alterar seus resultados esperados e passaram. O histórico acima descreve o estado anterior à correção; os detalhes e a validação posterior estão em [NOTAL-SELECTORS-REPORT.md](NOTAL-SELECTORS-REPORT.md). Isso não constitui homologação integral da linguagem.
