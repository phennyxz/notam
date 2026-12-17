# Terceira rodada de homologação — parcial

Base de produção: `da17090`, NOTAL 0.1.0-alpha.1; Node v22.23.2, Linux x64. Os relatórios anteriores permanecem preservados. Não houve alteração do interpretador nem da especificação. Esta rodada não concluiu a homologação nem a matriz requisito a requisito. Não é possível calcular um percentual defensável de cobertura normativa enquanto não houver um inventário completo e revisado dos requisitos; cobertura de código não substitui esse inventário.

## Validação executada

- `npm test`: 20 testes passaram, incluindo dois novos testes de projeção.
- `npm run test:all`: 20 testes existentes e de projeção e 13 testes novos passaram; a auditoria existente registrou 30 PASS, 0 FAIL, 6 BLOCKED, 4 UNSPECIFIED e 2 SKIPPED. Os dois SKIPPED referem-se ao instrumento antigo da auditoria e não refletem os novos testes separados desta rodada.
- `npm run test:coverage`: 13 testes novos passaram. Cobertura V8 apenas de `src/notam/core.js`, exercitada por `tests/third/*.test.mjs`: linhas 99,38%, funções 100%, ramificações 76,61%. A unidade de linhas é pouco informativa neste arquivo, que comprime várias instruções em cada linha; esta medição não cobre o aplicativo inteiro.
- `npm run test:third:performance`: medições abaixo. `npm run test:third:browser` requer servidor Vite em `127.0.0.1:5173` e Chromium CDP na porta 9228, ambos iniciados previamente; acesso local precisou de execução fora do sandbox.
- `npm run build`: passou.

A nova suíte cobre S aberta e fechada, herança de duração/oitava, escopo temporal de S, composição de acordes, paralelos, repetição e seletores, equivalência de declarações, entradas inválidas e 200 sequências geradas com quatro sementes determinísticas. Não é exaustiva e não estabelece ausência de colisões ou ambiguidades.

## Corpus

Foram acrescentados Hino à Alegria (trecho), valsa original, peça em 6/8, dueto, coral de quatro vozes e composição de 1.000 eventos. Cada um tem alturas e duração esperadas independentes em `tests/third/corpus.test.mjs`. Juntam-se aos quatro arquivos anteriores. Não há corpus completo: faltam obras solicitadas representáveis dentro do núcleo e outras dependem de sintaxe não especificada, como técnicas e metadados instrumentais. Ao verificar a nova fixture do Hino, corrigiu-se sua escrita de 17 para os 16 pulsos planejados, preservando o esperado; não houve alteração do interpretador.

## Resolução contextual e ambiguidades

`BPM120 R4 S (1c4),1d4; s1 s2` produz os mesmos dois eventos que `BPM120 R4 S(1c4,1d4) s1 s2`. O exemplo particular passou, sem provar correção exaustiva da resolução de listas. Nenhuma nova ambiguidade formal foi comprovada nesta rodada; não foi demonstrada inexistência de ambiguidades.

## Navegador e reprodução

A automação Chromium executou abertura, edição, validação, atualização da tabela, visualização de erro e parada, sem exceções de runtime observadas. O texto após acionar reprodução permaneceu no estado de validação; isso não comprova que o áudio iniciou. Não foram verificadas pausa/reinício, importação/exportação, responsividade ou todo o console. Não foi capturada saída acústica nem medido desvio temporal de reprodução; precisão de áudio permanece NÃO MEDIDA. As durações simbólicas das rodadas anteriores não são uma medição de áudio.

## Projeção

`projection-third.test.ts` comprova que a expressão livre `sereno` existe no evento NOTAM mas é descartada na cópia para a grade, enquanto o texto da intenção é mantido. A implementação documenta projeção unidirecional; também rejeita mais de oito ramos, alturas fora de MIDI, sobreposição de mesma altura na pista e grade acima do limite. Pausas não são eventos explícitos da grade, apenas intervalos temporais. A perda de descritor deve ser considerada na interoperabilidade; não foi investigada toda a cadeia de exportação.

## Desempenho

Amostra de uma execução, com GC solicitado antes de cada caso; heap e RSS são diferenças no processo, não picos nem medições isoladas, e variam com GC e ambiente.

| Eventos | Fonte (caracteres) | Tempo ms | Δ heap bytes | Δ RSS bytes | Resultado |
|---:|---:|---:|---:|---:|---|
| 100 | 410 | 17,12 | 718272 | 917504 | 100 eventos |
| 1.000 | 4010 | 39,31 | 1824824 | 7917568 | 1.000 eventos |
| 10.000 | 40010 | 290,56 | 20065168 | 28274688 | 10.000 eventos |
| 100.000 | 400010 | 0,34 | — | — | rejeitada: fonte acima de 100.000 caracteres |

Forma compacta `1c4^100000` também é rejeitada por repetição acima de 20.000; há ainda um limite de expansão. O limite não demonstra falha normativa, pois limites numéricos e de expansão estão em aberto. Não se mediu o desempenho real de 100 mil eventos.

## Rastreabilidade e parecer

A matriz anterior permanece em `NOTAL-SPEC-COVERAGE.md`; ela ainda é parcial. Os testes novos estão identificados pelos nomes em `tests/third/conformance.test.mjs` e `tests/third/corpus.test.mjs`. Falta decompor toda a especificação em requisitos atômicos, definir o denominador, associar casos positivos, negativos e de fronteira e verificar itens não exercitados. Faltam também análise exaustiva de escopos e colisões, corpus completo, métricas de áudio e mais cenários de interface. Não foram encontrados novos defeitos normativos comprovados nesta amostra; a perda da projeção é comprovada e já era documentada. Parecer de conformidade global: **INCONCLUSIVO**.
