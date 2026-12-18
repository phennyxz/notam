# NOTAM — Transições e técnicas


## Estrutura de transição e técnicas — extensão em consolidação

Decisão autoral de 17/12/2026: a álgebra distingue sucessão `()`, simultaneidade `[]` e transição `{}`. O operador `^N` permanece repetição. Chaves representam domínio relacional ordenado entre estados musicais, não um alias de sequência. A técnica associada determina a propriedade afetada; a estrutura não se restringe a altura ou slide.

São formas aprovadas para a extensão:
```text
BPM120 R4
tS{4e4 4g4 4a4}
```
```text
BPM120 R4
tS{4(e g a)4}
```
Ambas resolvem Mi4, Sol4, Lá4 com duração nominal individual de 1/2 s e relações dirigidas E4→G4 e G4→A4. A herança de duração, domínio e oitava segue as regras existentes; o agrupamento sequencial interno fornece os estados na ordem resolvida. Preservar a fonte, a hierarquia e a proveniência; equivalência relacional não implica identidade da árvore.

A duração nominal de referência dos três estados é 3/2 s, pela soma das durações de origem; esta referência não estabelece ataques efetivos, momento de interpolação ou duração sonora. A definição geral de D(transição), a semântica de chaves desacompanhadas de técnica, ataques/reataques, sustentação final, curvas, pausas, acordes, paralelos, estados de mesma altura e relações com pontos de controle continuam pendentes de decisão. Não interpretar chaves como sequência comum nem assumir interpolação linear. Não inferir pareamentos de vozes ou alturas de acordes. A normalização deve preservar relações e escopos, não apenas eventos achatados.

O perfil inicial convenciona ts (staccato), tv (vibrato), tt (tremolo), tS (slide) e tN (referência a T). O modelo geral de escopo e t0 segue a decisão de 18/12/2026 na especificação; aglutinação usa sequência máxima de dígitos. Aplicações individuais, contínuas e relacionais respeitam a natureza dos alvos; combinações como tSv{4e4 4g4 4a4} não são rejeitadas apenas por diferença de natureza. Parâmetros, catálogo detalhado, compatibilidade e realização continuam em consolidação. tS(...) não é automaticamente equivalente a tS{...}.

A decisão de 18/12/2026 substitui propostas anteriores que tratavam t0 como inválido ou exigiam exclusivamente T: ...;. Ver o modelo geral e as listas na [especificação](especificacao-v0.1.md).

I/i e X/x permanecem descritores autorais independentes. Técnicas pertencem à própria notação Code; interfaces que usam as quatro linhas Code, Letra, Intenção e Expressão não devem acrescentar uma quinta linha. Metadados instrumentais permanecem externos. Capacidade acústica não determina validade estrutural; preservar informação e diagnosticar incompatibilidades.

Estado: decisão estrutural aprovada; extensão gramatical e temporal ainda em consolidação, não implementada nem homologada nesta revisão. A base v0.1 existente continua válida. 

## Critérios de continuidade

- Integrar a gramática completa, com chaves balanceadas e limites de listas S; preservar texto livre de I/X.
- Testar equivalência explícita/herdada, escopos, referências S, repetições e aninhamento; distinguir relações de eventos e de execução.
- Revisar os documentos t/T da branch de homologação quando publicados, incluindo catálogo, exemplos, colisões, migração e plano de testes. Preservar os 184 requisitos históricos e registrar novos requisitos separadamente.
- Não migrar efeitos legados nem declarar suporte acústico sem validação.

Registro de integração: a branch local de homologação e o commit e7c8600 não estavam disponíveis no remoto na publicação deste documento; este registro não substitui nem incorpora silenciosamente aqueles artefatos.
