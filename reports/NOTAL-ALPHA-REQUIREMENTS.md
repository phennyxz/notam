# Requisitos adicionais do perfil alpha

Os 184 requisitos históricos não foram alterados. Esta matriz adicional cobre somente o escopo inicial identificado, não prova cobertura total da extensão. VERIFIED significa que o critério finito citado passou; PARTIAL e BLOCKED mantêm lacunas.

| ID | Requisito | Estado | Critério ou impedimento |
|---|---|---|---|
| TA-01 | Tokens s/v/t/S e segmentação máxima | VERIFIED | tests/techniques-alpha.test.ts: seletores e segmentação |
| TA-02 | Referências T antecipadas e conflitos | VERIFIED | tests/techniques-alpha.test.ts: T antecipada e definições inválidas |
| TA-03 | Parâmetros rate/depth de vibrato | PARTIAL | tests/techniques-alpha.test.ts: parâmetros válidos e rate zero; outras fronteiras pendentes |
| TA-04 | Hierarquia e origem das aplicações | PARTIAL | tests/techniques-alpha.test.ts: árvores distintas; edições de AST não serializadas |
| TA-05 | Transições explícitas e herdadas E→G→A | VERIFIED | tests/techniques-alpha.test.ts: transições explícita e herdada |
| TA-06 | Transição descendente e número de estados | VERIFIED | tests/techniques-alpha.test.ts: direção e número de estados |
| TA-07 | Técnicas simultâneas e aninhadas em transição | PARTIAL | tests/techniques-alpha.test.ts: composição tSv e tv interno; matriz de combinações incompleta |
| TA-08 | Independência de I/X e repetição | PARTIAL | tests/techniques-alpha.test.ts: repetição, referências e I/X; não exaustivo |
| TA-09 | Preservar técnica desconhecida com diagnóstico | VERIFIED | tests/techniques-alpha.test.ts: técnica desconhecida |
| TA-10 | Projeção gráfica sem perda | BLOCKED | Grade/partitura rejeitam explicitamente técnica e transição; sem edição estruturada |
| TA-11 | Realização acústica experimental | PARTIAL | tests/third/audio-browser.mjs: OfflineAudioContext; dispositivo e todas as combinações não medidos |
| TA-12 | Serialização reversível da representação | PARTIAL | serializeNotamAst cobre árvore e edições do subconjunto testado; combinações completas ainda não homologadas |
| TA-13 | Compatibilidade instrumental explícita | BLOCKED | Não existe validador de instrumento para o novo perfil |
| TA-14 | Compatibilidade de arquivos e som legados | PARTIAL | tests/projection-third.test.ts cobre staccato legado; demais combinações não foram homologadas |
| TA-15 | Interface Code com edição estrutural | BLOCKED | Painel NOTAM edita texto; grade Code não edita escopos t/T ou transições |
| TA-16 | Semântica geral de duração, ataques e curvas | BLOCKED | Regra normativa geral permanece em aberto; perfil sonoro linear é opcional |
| TA-17 | Seletores inválidos e delimitadores incompatíveis | VERIFIED | tests/techniques-alpha.test.ts: t0, t01, índice ausente e fechamento incompatível |
| TA-18 | Exemplos de demonstração carregáveis | PARTIAL | tests/third/techniques-browser.mjs valida 16 exemplos; edição gráfica e reprodução de todas as combinações não medidas |

Total: 18; VERIFIED 6; PARTIAL 8; BLOCKED 4.
