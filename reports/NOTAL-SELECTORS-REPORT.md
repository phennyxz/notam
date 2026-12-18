# Correção normativa dos seletores I/X

Base da auditoria inicial: `ae43d2a`. A auditoria original e seus resultados permanecem em `NOTAL-TEST-REPORT.md` e `NOTAL-TEST-REPORT.json`. Esta rodada corrige apenas TEC-01–04; o arquivo `NOTAL-SELECTORS-REPORT.json` registra a reexecução posterior.

## Causas e correções

- TEC-01: a expressão regular do parser exigia um seletor simples seguido de dígitos e espaço ou bloco, impedindo `ix1`, `i1x2` e `x2i1`. O parser reconhece as formas compactas e mantém cada família separada.
- TEC-02: o mesmo reconhecimento exigia dígitos. Agora a ausência de índice é mantida até a coleta completa das declarações e só resolve para 1 quando a lista correspondente é unitária.
- TEC-03: o parser usava o validador de inteiro estritamente positivo. Agora zero é preservado como supressão explícita por família; a cópia de contexto em cada objeto restaura o escopo superior ao sair.
- TEC-04: os seletores eram imediatamente gravados num objeto, sobrescrevendo seleções anteriores. A lista completa de seletores é validada após resolver índices implícitos; redundâncias equivalentes são aceitas e contradições são rejeitadas.

## Validação

Antes: TEC-01–04 FAIL. Depois: quatro PASS, com os mesmos resultados esperados. `npm test`: 18 testes passaram, incluindo cinco novos testes de regressão com múltiplos casos. `npm run test:techniques`: quatro PASS e uma capacidade t/T UNSPECIFIED. `npm run test:all`: 18 testes passaram e auditoria com 30 PASS, 0 FAIL, 6 BLOCKED, 4 UNSPECIFIED e 2 SKIPPED. `npm run build`: passou. Os testes existentes foram preservados. Não se detectou regressão nos testes executados.

A execução de `npm test` no sandbox falhou por EPERM ao abrir o socket IPC do tsx; a execução fora do sandbox passou. A suíte completa fora do sandbox permitiu executar os cenários de 100, 1.000 e 10.000 eventos; 100.000 foram bloqueados pelo limite experimental da fonte. Os tempos são específicos da execução e não constituem benchmark.

Os testes cobrem seletores separados e compactos, índices implícitos e declarações posteriores, supressão independente, múltiplos níveis de herança, paralelos, referências S, redundância e contradição, índices ausentes, inválidos e negativos, preservação de caixa e exigência de objeto tonal. Não foi identificada nova ambiguidade normativa nos casos corrigidos. Não foram implementadas técnicas t/T. Persistem as limitações da auditoria parcial, interoperabilidade, corpus, cobertura, navegador e áudio descritas no relatório original; não há homologação integral.
