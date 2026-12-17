# Relatório de integração alpha — transições e técnicas

Base integrada: `origin/main` em `7bc54ff0883535e28d8c29271374ea6c87227961`; branch de homologação. Este relatório descreve um incremento **parcial**, não uma homologação integral nem uma declaração de estabilidade para integração entre aplicativos. Os relatórios e os 184 requisitos históricos foram preservados.

## Implementado

O núcleo reconhece `ts`, `tv`, `tt`, `tS`, `tN`, aglutinação por sequências máximas de dígitos e letras, T com parâmetros de vibrato, referências antecipadas, aninhamento, repetições, I/X e blocos de transição. `parseNotam` devolve árvore, fonte, eventos, estados monofônicos, relações dirigidas e diagnósticos. Os dois exemplos aprovados E→G→A têm referência nominal de 3/2 s e árvores diferentes. `serializeNotam` preserva a fonte original; `serializeNotamAst` serializa a árvore do subconjunto implementado e testa edição e round-trip do corpus.

O painel NOTAM oferece 16 exemplos carregáveis e exibe estados e relações. O motor possui perfis experimentais de staccato, vibrato, tremolo e slide; o slide linear com sustentação final exige opção explícita. Nenhum desses parâmetros de motor constitui regra normativa. Técnicas desconhecidas são preservadas e diagnosticadas.

## Testes executados

- `npm install --no-audit --no-fund`: passou; o lockfile foi versionado para reprodução de dependências.
- `npm test`: 38 testes passaram na última execução. `npm run test:all`: passou com os 38 testes principais e 13 casos da terceira rodada; a auditoria registrou 30 PASS, 0 FAIL, 7 BLOCKED, 3 UNSPECIFIED, 2 SKIPPED; os SKIPPED referem-se ao processo da auditoria, não aos testes separados de navegador/cobertura.
- `npm run test:coverage`: 51 testes passaram na execução medida; cobertura V8 de `src/notam/core.js`: 99,57% de linhas, 100% de funções e 84,20% de ramificações. Isso não mede o aplicativo inteiro e não é cobertura normativa.
- `npm run build`: passou.
- `npm run test:browser`: passou no painel e nas quatro linhas; o teste não mediu áudio físico. `npm run test:techniques:browser`: 16 exemplos validaram, relação foi exibida, projeção incapaz foi rejeitada e controles tocar/pausar/retomar/reiniciar/parar e indicador de posição foram exercitados sem exceções ou `console.error` observados. O conteúdo do Blob de salvamento foi comparado com a fonte e reaberto pelo controle de arquivo; o arquivo físico baixado não foi confirmado no ambiente isolado do Chromium. Exportações de outros formatos não foram testadas integralmente nesta rodada.
- `npm run test:audio`: em Chromium `OfflineAudioContext`, staccato ficou silencioso na janela 0,35–0,45 s enquanto a nota simples permaneceu audível; vibrato/tremolo e vibrato aninhado alteraram as amostras; o último estado de slide produziu aproximadamente 440 Hz e silêncio após o término. Isso é renderização offline do motor, não medição da saída de alto-falante, latência ou precisão em todos os dispositivos.
- `npm run test:performance`: 100, 1.000 e 10.000 eventos passaram; 100.000 foram bloqueados pelo limite de 100.000 caracteres da fonte. O teste `test:third:performance` mediu, em uma execução, aproximadamente 16 ms/0,78 MB de heap para 100, 43 ms/1,96 MB para 1.000 e 356 ms/21,67 MB para 10.000; valores são diferenças de heap, não picos.

## Cobertura normativa e pendências

A matriz histórica de 184 requisitos é um registro anterior e não foi recalculada. A nova [matriz alpha](NOTAL-ALPHA-REQUIREMENTS.md) identifica 18 requisitos adicionais: 6 VERIFIED (33,33%), 8 PARTIAL (44,44%) e 4 BLOCKED (22,22%). O denominador cobre somente essa amostra de requisitos, não toda a norma. Um VERIFIED significa apenas que os critérios finitos indicados na matriz passaram.

Permanecem necessários: edição estruturada de técnicas/transições na linha Code e projeção para grade/partitura sem perda; homologação abrangente da serialização da representação intermediária; diagnóstico de compatibilidade instrumental; testes completos de arquivos antigos, browser e exportação; corpus integral; e validação acústica de dispositivos reais. A grade atual **recusa explicitamente** a projeção que perderia técnicas ou transições. O painel NOTAM permite editar a fonte, mas isso não equivale à edição estruturada da linha Code.

Duração efetiva, reataques, curva, sustentação final, pausas, acordes, estados iguais e significado de transição sem técnica continuam sujeitos a decisão normativa. O perfil atual rejeita transições com pausa, acorde ou paralelo como limitação experimental; não define tais casos como musicalmente inválidos. Staccato/tremolo dentro de transição e técnicas desconhecidas são recusados pelo motor, preservando a fonte. O código representa coordenadas nominais e marca `timeAuthority=nominal-reference` para documentos com transição.
