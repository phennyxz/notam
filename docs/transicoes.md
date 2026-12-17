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

O perfil inicial aprovado associa ts a staccato, tv a vibrato, tt a tremolo, tS a slide e tN a referência a T. Aplicações individuais, contínuas e relacionais são semanticamente distintas; composições simultâneas e aninhadas, inclusive tSv{4e4 4g4 4a4}, devem ser investigadas sem rejeitar apenas por diferença de natureza dos alvos. A aglutinação de índices e letras segue a regra de sequência máxima de dígitos; supressão, parâmetros adicionais, catálogo extensível e compatibilidade de técnicas continuam em estudo. A forma tS(...) da proposta anterior deve ser revista em relação a tS{...}; não se estabelece equivalência automática.

I/i e X/x permanecem descritores autorais independentes. Técnicas pertencem à própria notação Code; interfaces que usam as quatro linhas Code, Letra, Intenção e Expressão não devem acrescentar uma quinta linha. Metadados instrumentais permanecem externos. Capacidade acústica não determina validade estrutural; preservar informação e diagnosticar incompatibilidades.

Estado: decisão estrutural e perfil inicial aprovados; regras gerais de realização temporal continuam em consolidação. O núcleo experimental cobre um subconjunto, sem homologação integral. A base v0.1 existente continua válida.

## Critérios de continuidade

- Integrar a gramática completa, com chaves balanceadas e limites de listas S; preservar texto livre de I/X.
- Testar equivalência explícita/herdada, escopos, referências S, repetições e aninhamento; distinguir relações de eventos e de execução.
- Revisar os documentos t/T da branch de homologação quando publicados, incluindo catálogo, exemplos, colisões, migração e plano de testes. Preservar os 184 requisitos históricos e registrar novos requisitos separadamente.
- Não migrar efeitos legados nem declarar suporte acústico sem validação.

Registro de integração: a proposta da branch de homologação está em `docs/propostas/` e foi reconciliada com esta decisão; ela não substitui a especificação vigente.
