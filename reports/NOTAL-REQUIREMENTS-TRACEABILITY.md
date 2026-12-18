# Rastreabilidade dos requisitos

Fonte normativa e campos completos em `NOTAL-NORMATIVE-REQUIREMENTS.md` e `.json`. `audit.mjs`: IDs LEX/SYN/SEM/TEC/TMP/ROB; `core`, `timing`, `selectors`, `conformance`: nomes de testes em `notal/tests/core.test.ts`, `timing.test.ts`, `selectors.test.ts`, `third/conformance.test.mjs`. Entradas sem referência não têm caso identificado. Testes da terceira rodada estão não versionados na árvore atual.

| ID | Seção | Requisito | Positivo | Negativo | Fronteira | Estado |
|---|---|---|---|---|---|---|
| NR-001 | 1 | Distinguir letras maiúsculas e minúsculas na análise | LEX-01, LEX-02 | LEX-02, LEX-03 | — | PARTIAL |
| NR-002 | 1 | Reconhecer os doze símbolos tonais na ordem cromática | LEX-01 | — | — | PARTIAL |
| NR-003 | 1 | Resolver p como evento de silêncio sem altura | SEM-01, TMP-08 | — | — | PARTIAL |
| NR-004 | 1 | Interpretar o temporizador na frente do evento | SEM-01 | — | — | PARTIAL |
| NR-005 | 1 | Permitir um ou mais grupos de tons por evento | SYN-01 | — | — | PARTIAL |
| NR-006 | 1 | Associar ao grupo a oitava escrita após ele | SYN-01 | — | — | PARTIAL |
| NR-007 | 1 | Não aceitar @ como operador do núcleo sequencial | — | conformance: fronteiras e símbolos proibidos | — | PARTIAL |
| NR-008 | 1 | Calcular posição relativa a partir da composição | TMP-08 | — | — | PARTIAL |
| NR-009 | 1 | Exigir magnitude escrita inteira e não nula | — | SYN-02, ROB-01 | SYN-02 | PARTIAL |
| NR-010 | 1 | Produzir duração positiva para eventos resolvidos | SEM-01, SEM-02 | — | — | PARTIAL |
| NR-011 | 2 | Resolver tons justapostos como acorde simultâneo | SYN-01 | — | — | PARTIAL |
| NR-012 | 2 | Encerrar grupo tonal quando sua oitava ocorre | SYN-01 | — | — | PARTIAL |
| NR-013 | 2 | Aplicar a todos os grupos do acorde a duração frontal | SYN-01 | — | — | PARTIAL |
| NR-014 | 2 | Preservar o conjunto de alturas quando reordenados os tons | — | — | — | UNTESTED |
| NR-015 | 3 | Separar eventos por espaço | LEX-02, SYN-01 | — | — | PARTIAL |
| NR-016 | 3 | Resolver parênteses como sequência | SYN-01 | — | — | PARTIAL |
| NR-017 | 3 | Resolver colchetes como paralelo | SYN-01, TMP-08 | — | — | PARTIAL |
| NR-018 | 3 | Permitir eventos e blocos como filhos | SYN-01 | — | — | PARTIAL |
| NR-019 | 3 | Aceitar acorde elementar sem colchetes | SYN-01 | — | — | PARTIAL |
| NR-020 | 3 | Iniciar ramos paralelos na mesma posição | TMP-08 | — | — | PARTIAL |
| NR-021 | 3 | Resolver duração paralela pelo máximo | SYN-01, TMP-08 | — | — | PARTIAL |
| NR-022 | 4 | Herdar magnitude do temporizador de bloco | SEM-01, conformance: herança de duração e oitava, com sobreposição local | — | — | PARTIAL |
| NR-023 | 4 | Herdar oitava declarada no fim do bloco | SEM-01, conformance: herança de duração e oitava, com sobreposição local | — | — | PARTIAL |
| NR-024 | 4 | Dar precedência ao valor explícito no descendente | SEM-01 | — | — | PARTIAL |
| NR-025 | 4 | Dar precedência à herança do ancestral mais próximo | conformance: herança de duração e oitava, com sobreposição local | — | — | PARTIAL |
| NR-026 | 4 | Não atribuir altura a pausas sob herança de oitava | SEM-01 | — | — | PARTIAL |
| NR-027 | 4 | Rejeitar evento tonal sem atributos suficientes | — | — | — | UNTESTED |
| NR-028 | 5 | Repetir em sequência a expressão precedente N vezes | SYN-01 | — | — | PARTIAL |
| NR-029 | 5 | Exigir quantidade de repetição inteira positiva | — | SYN-02 | SYN-02 | PARTIAL |
| NR-030 | 5 | Distinguir ataques repetidos de um evento sustentado | core: pausas, acordes, paralelos e repetição | — | — | PARTIAL |
| NR-031 | 5 | Não atribuir operação de repetição normativa a asterisco | — | conformance: fronteiras e símbolos proibidos | — | PARTIAL |
| NR-032 | 6 | A duração do evento corresponde à duração frontal resolvida | SEM-01 | — | — | PARTIAL |
| NR-033 | 6 | A duração da pausa corresponde à duração frontal resolvida | SEM-01 | — | — | PARTIAL |
| NR-034 | 6 | Somar durações sequenciais | SYN-01, ROB-04 | — | — | PARTIAL |
| NR-035 | 6 | Usar o máximo para duração do paralelo | TMP-08 | — | — | PARTIAL |
| NR-036 | 6 | Multiplicar a duração da expressão por N na repetição | SYN-01 | — | — | PARTIAL |
| NR-037 | 6 | Converter usando a referência do domínio efetivo | SEM-02 | — | — | PARTIAL |
| NR-038 | 6.1 | Tratar BPM como grandeza racional exata positiva | — | — | — | UNTESTED |
| NR-039 | 6.1 | Tratar UPM como grandeza racional exata positiva | — | — | — | UNTESTED |
| NR-040 | 6.1 | Calcular unidade multiplicativa como 60/UPM | SEM-02 | — | — | PARTIAL |
| NR-041 | 6.1 | Calcular pulsação divisiva como 60/BPM | SEM-02 | — | — | PARTIAL |
| NR-042 | 6.1 | Rejeitar razão R nula | — | timing: R zero e grade inválida são rejeitados | timing: R zero e grade inválida são rejeitados | PARTIAL |
| NR-043 | 6.1 | Derivar UPM de BPM e magnitude de R | SEM-03 | — | — | PARTIAL |
| NR-044 | 6.1 | Derivar BPM de UPM e magnitude de R | — | — | — | UNTESTED |
| NR-045 | 6.1 | Selecionar domínio global pelo sinal de R | SEM-02 | — | — | PARTIAL |
| NR-046 | 6.1 | Permitir magnitude racional positiva de R | — | — | — | UNTESTED |
| NR-047 | 6.1 | Selecionar domínio negativo quando há somente BPM | — | — | — | UNTESTED |
| NR-048 | 6.1 | Selecionar domínio positivo quando há somente UPM | — | — | — | UNTESTED |
| NR-049 | 6.1 | Não inferir frequência ausente a partir apenas de BPM ou UPM | — | — | — | UNTESTED |
| NR-050 | 6.1 | Não escolher domínio global quando BPM e UPM coexistem sem R | — | core: erros explícitos | — | PARTIAL |
| NR-051 | 6.1 | Rejeitar resolução física quando apenas R está disponível | — | — | — | UNTESTED |
| NR-052 | 6.1 | Rejeitar BPM, UPM e R inconsistentes | — | — | — | UNTESTED |
| NR-053 | 6.1 | Rejeitar evento cujo domínio não possui frequência | — | — | — | UNTESTED |
| NR-054 | 6.1 | Não alterar referência autoral por normalização posterior | — | — | — | UNTESTED |
| NR-055 | 6.1 | Calcular duração positiva multiplicando unidade UPM pela magnitude | SEM-02 | — | — | PARTIAL |
| NR-056 | 6.1 | Calcular duração negativa dividindo pulsação BPM pela magnitude | SEM-02 | — | — | PARTIAL |
| NR-057 | 6.1 | Tratar sinais locais como seletores absolutos | SEM-02 | — | — | PARTIAL |
| NR-058 | 6.1 | Aplicar o domínio explícito mais próximo | SEM-02 | — | — | PARTIAL |
| NR-059 | 6.1 | Restaurar domínio ao sair de bloco | SEM-02 | — | — | PARTIAL |
| NR-060 | 6.1 | Restringir sinal de evento ao evento | — | — | — | UNTESTED |
| NR-061 | 6.1 | Aplicar domínio sinalizado ao bloco | — | — | — | UNTESTED |
| NR-062 | 6.1 | Herdar magnitude de temporizador de bloco sinalizado | SEM-02 | — | — | PARTIAL |
| NR-063 | 6.1 | Resolver herança de magnitude independentemente do domínio | SEM-02 | — | — | PARTIAL |
| NR-064 | 6.1 | Permitir temporizador local substituir magnitude herdada | SEM-01 | — | — | PARTIAL |
| NR-065 | 6.1 | Herdar domínio vigente quando não há sinal local | SEM-02 | — | — | PARTIAL |
| NR-066 | 6.1 | Distribuir magnitude herdada antes da conversão física | SEM-02 | — | — | PARTIAL |
| NR-067 | 6.1 | Não modificar oitava, índice ou repetição pelo sinal de domínio | — | — | — | UNTESTED |
| NR-068 | 6.1 | Resolver temporizadores de S sem sinal no domínio da chamada | conformance: S resolvida no domínio da chamada e sinal interno prevalece | — | — | PARTIAL |
| NR-069 | 6.1 | Preservar os sinais internos explícitos de S | conformance: S resolvida no domínio da chamada e sinal interno prevalece | — | — | PARTIAL |
| NR-070 | 6.1 | Produzir posições racionais não negativas | TMP-08 | — | — | PARTIAL |
| NR-071 | 6.1 | Calcular MDUM exata pelo MDC e MMC temporais | SEM-03 | — | — | PARTIAL |
| NR-072 | 6.1 | Calcular frequência normalizada a partir da MDUM | SEM-03 | — | — | PARTIAL |
| NR-073 | 6.1 | Excluir zeros do MDC da normalização | — | — | — | UNTESTED |
| NR-074 | 6.1 | Preservar posições na normalização | timing: R4 para R12 mantém posições e durações | — | — | PARTIAL |
| NR-075 | 6.1 | Preservar durações na normalização | timing: R4 para R12 mantém posições e durações | — | — | PARTIAL |
| NR-076 | 6.1 | Preservar ataques na normalização | — | — | — | UNTESTED |
| NR-077 | 6.1 | Preservar atributos relevantes na normalização | — | — | — | UNTESTED |
| NR-078 | 6.1 | Não criar R normalizado sem BPM | — | — | — | UNTESTED |
| NR-079 | 6.1 | Preservar andamento ao normalizar | — | — | — | UNTESTED |
| NR-080 | 6.1 | Não arredondar silenciosamente a resolução temporal | SEM-03 | — | — | PARTIAL |
| NR-081 | 6.2 | K maiúsculo indica modo maior | — | — | — | UNTESTED |
| NR-082 | 6.2 | k minúsculo indica modo menor | — | — | — | UNTESTED |
| NR-083 | 6.2 | Interpretar tônica segundo alfabeto cromático sensível à caixa | — | — | — | UNTESTED |
| NR-084 | 6.2 | Não proibir tons cromáticos fora da tonalidade | — | — | — | UNTESTED |
| NR-085 | 6.2 | Não gerar evento nem alterar alturas por K/k | — | — | — | UNTESTED |
| NR-086 | 6.2 | Não alterar duração por K/k | — | — | — | UNTESTED |
| NR-087 | 6.2 | Calcular figura simples como fração 1/f de semibreve | — | — | — | UNTESTED |
| NR-088 | 6.2 | Calcular figura pontuada como 3/(2f) | TMP-07 | — | — | PARTIAL |
| NR-089 | 6.2 | Não alterar razão física pelo prefixo de figura | — | — | — | UNTESTED |
| NR-090 | 6.2 | Aceitar R sem figura de pulsação | SEM-02 | — | — | PARTIAL |
| NR-091 | 6.2 | Não inferir figura de pulsação de R sem prefixo | — | — | — | UNTESTED |
| NR-092 | 6.2 | Calcular pulsações métricas por compasso segundo N, d e v | TMP-07 | — | — | PARTIAL |
| NR-093 | 6.2 | Calcular duração de compasso em segundos com figura explícita | TMP-07 | — | — | PARTIAL |
| NR-094 | 6.2 | Calcular comprimento métrico na grade multiplicativa | — | — | — | UNTESTED |
| NR-095 | 6.2 | Preservar figura de pulsação ao normalizar | — | — | — | UNTESTED |
| NR-096 | 6.2 | Preservar tonalidade e métrica K/k ao normalizar | — | — | — | UNTESTED |
| NR-097 | 6.3 | Aceitar declarações fixas compactas com complemento justaposto | core: formas equivalentes e metadados | — | — | PARTIAL |
| NR-098 | 6.3 | Aceitar dois-pontos opcionais nas declarações fixas | core: formas equivalentes e metadados | — | — | PARTIAL |
| NR-099 | 6.3 | Aceitar terminador opcional nas declarações fixas | core: formas equivalentes e metadados | — | — | PARTIAL |
| NR-100 | 6.3 | Aceitar os três tipos de separador lexical | LEX-02 | — | — | PARTIAL |
| NR-101 | 6.3 | Aceitar listas I/X/S fechadas por parênteses | core: formas equivalentes e metadados | — | — | PARTIAL |
| NR-102 | 6.3 | Aceitar lista aberta terminada por ponto e vírgula | core: formas equivalentes e metadados | — | — | PARTIAL |
| NR-103 | 6.3 | Aceitar lista aberta terminada por quebra de linha | core: formas equivalentes e metadados | — | — | PARTIAL |
| NR-104 | 6.3 | Aceitar dois-pontos opcionais em listas | core: formas equivalentes e metadados | — | — | PARTIAL |
| NR-105 | 6.3 | Separar itens de listas por vírgula externa | core: formas equivalentes e metadados | — | — | PARTIAL |
| NR-106 | 6.3 | Preservar agrupamentos internos em listas S | core: formas equivalentes e metadados | — | — | PARTIAL |
| NR-107 | 6.3 | Continuar lista aberta em quebra dentro de agrupamento | — | — | — | UNTESTED |
| NR-108 | 6.3 | Continuar lista aberta em quebra após vírgula | — | — | — | UNTESTED |
| NR-109 | 6.3 | Aceitar listas fechadas em múltiplas linhas | — | — | — | UNTESTED |
| NR-110 | 6.3 | Não exigir linha em branco antes do corpo | core: formas equivalentes e metadados | — | — | PARTIAL |
| NR-111 | 6.3 | Rejeitar lista aberta sem terminador inequívoco | — | — | — | UNTESTED |
| NR-112 | 6.3 | Rejeitar dois-pontos dentro de evento tonal | — | — | — | UNTESTED |
| NR-113 | 6.4 | Aceitar declarações globais antes, depois e entre expressões externas | core: formas equivalentes e metadados | — | — | PARTIAL |
| NR-114 | 6.4 | Rejeitar declaração global dentro de bloco musical | — | core: erros explícitos | — | PARTIAL |
| NR-115 | 6.4 | Rejeitar declaração global dentro de item S | — | — | — | UNTESTED |
| NR-116 | 6.4 | Rejeitar declaração entre modificador e objeto | — | — | — | UNTESTED |
| NR-117 | 6.4 | Preservar a ordem relativa das expressões externas | conformance: posições, domínios, lista e pontuação equivalentes | — | — | PARTIAL |
| NR-118 | 6.4 | Aceitar i/x/s antes de suas definições | SEM-04, selectors: índices implícitos são resolvidos depois das declarações | — | — | PARTIAL |
| NR-119 | 6.4 | Rejeitar ciclos diretos e indiretos de referências S | — | SYN-03 | — | PARTIAL |
| NR-120 | 6.4 | Rejeitar índice S inexistente | — | core: erros explícitos | — | PARTIAL |
| NR-121 | 6.4 | Preservar ordem dos itens indexados de listas | — | core: erros explícitos | — | PARTIAL |
| NR-122 | 6.4 | Não atribuir duração às declarações | conformance: posições, domínios, lista e pontuação equivalentes | — | — | PARTIAL |
| NR-123 | 6.4 | Não interromper sequência musical por declarações | — | — | — | UNTESTED |
| NR-124 | 6.4 | Aceitar declarações redundantes semanticamente idênticas | — | — | — | UNTESTED |
| NR-125 | 6.4 | Rejeitar declarações globais conflitantes | — | SYN-03 | — | PARTIAL |
| NR-126 | 6.4 | Não concatenar declarações repetidas de lista | — | core: erros explícitos | — | PARTIAL |
| NR-127 | 7 | Associar i a item da lista de intenção I | TEC-02 | — | — | PARTIAL |
| NR-128 | 7 | Associar x a item da lista de expressão X | selectors: índices implícitos são resolvidos depois das declarações | — | — | PARTIAL |
| NR-129 | 7 | Resolver s como referência musical a item S | SEM-04 | — | — | PARTIAL |
| NR-130 | 7 | Indexar listas a partir de 1 | TEC-01 | selectors: índices inválidos, caixa e seletores sem objeto tonal | selectors: índices inválidos, caixa e seletores sem objeto tonal | PARTIAL |
| NR-131 | 7 | Não atribuir duração própria aos seletores I/X | TEC-01 | — | — | PARTIAL |
| NR-132 | 7 | Rejeitar modificador I/X sem objeto tonal | — | selectors: índices inválidos, caixa e seletores sem objeto tonal | — | PARTIAL |
| NR-133 | 7 | Rejeitar ciclos e referências S inexistentes | — | SYN-03, core: erros explícitos | — | PARTIAL |
| NR-134 | 7 | Não executar código arbitrário presente na fonte | — | — | — | UNTESTED |
| NR-135 | 9 | Oferecer resolução temporal verificável | SEM-03 | — | — | PARTIAL |
| NR-136 | 9 | Declarar capacidades da implementação | — | — | — | UNTESTED |
| NR-137 | 9 | Explicitar incompatibilidades de implementação | — | — | — | UNTESTED |
| NR-138 | Seletores | Manter listas I e X independentes | selectors: seletores compactos e separados preservam famílias independentes | — | — | PARTIAL |
| NR-139 | Seletores | Vincular seletor ao objeto tonal subsequente | TEC-01 | — | — | PARTIAL |
| NR-140 | Seletores | Expandir ixN para iN e xN | TEC-01, selectors: seletores compactos e separados preservam famílias independentes | — | — | PARTIAL |
| NR-141 | Seletores | Aceitar seletores contíguos iNxM | selectors: seletores compactos e separados preservam famílias independentes | — | — | PARTIAL |
| NR-142 | Seletores | Aceitar seletores contíguos xMiN | selectors: seletores compactos e separados preservam famílias independentes | — | — | PARTIAL |
| NR-143 | Seletores | Rejeitar índice positivo inexistente em I/X | — | selectors: índices inválidos, caixa e seletores sem objeto tonal | — | PARTIAL |
| NR-144 | Seletores | Rejeitar seletores contraditórios da mesma família | — | TEC-04 | — | PARTIAL |
| NR-145 | Seletores | Aceitar seletores redundantes equivalentes | selectors: redundâncias equivalentes são aceitas e contradições rejeitadas | — | — | PARTIAL |
| NR-146 | Seletores | Resolver i/x implícito como 1 apenas em lista unitária | TEC-02 | selectors: índices implícitos são resolvidos depois das declarações | selectors: índices implícitos são resolvidos depois das declarações | PARTIAL |
| NR-147 | Seletores | Resolver ix implícito apenas quando ambas as listas são unitárias | selectors: índices implícitos são resolvidos depois das declarações | selectors: índices implícitos são resolvidos depois das declarações | — | PARTIAL |
| NR-148 | Seletores | Interpretar índice zero como ausência explícita | TEC-03 | — | — | PARTIAL |
| NR-149 | Seletores | Suprimir intenção sem suprimir expressão | selectors: supressão individual e restauração do contexto superior | — | — | PARTIAL |
| NR-150 | Seletores | Suprimir expressão sem suprimir intenção | selectors: supressão individual e restauração do contexto superior | — | — | PARTIAL |
| NR-151 | Seletores | Aceitar supressão zero sem lista correspondente | selectors: supressão individual e restauração do contexto superior | — | — | PARTIAL |
| NR-152 | Seletores | Permitir seleção interna restabelecer atributo suprimido | selectors: supressão individual e restauração do contexto superior | — | — | PARTIAL |
| NR-153 | Seletores | Restaurar contexto de cada família ao sair do objeto | selectors: supressão individual e restauração do contexto superior | — | — | PARTIAL |
| NR-154 | Seletores | Não alterar altura por supressão I/X | — | — | — | UNTESTED |
| NR-155 | Seletores | Não alterar duração ou domínio por supressão I/X | — | — | — | UNTESTED |
| NR-156 | Seletores | Rejeitar zero como temporizador, índice S e repetição | — | selectors: índices inválidos, caixa e seletores sem objeto tonal | selectors: índices inválidos, caixa e seletores sem objeto tonal | PARTIAL |
| NR-157 | Seletores | Evitar vazamento de seletores entre ramos irmãos | selectors: supressão individual e restauração do contexto superior | — | — | PARTIAL |
| NR-158 | Seletores | Preservar supressão explícita na normalização sintática | — | — | — | UNTESTED |
| NR-159 | Seletores | Preservar fonte autoral na normalização sintática | — | — | — | UNTESTED |
| NR-160 | 6.1 | Incluir pulsação ao determinar MDUM quando alinhamento métrico for exigido | — | — | — | UNTESTED |
| NR-161 | 6.1 | Refinar frequência normalizada pelo denominador da razão com BPM para alinhar pulsação | — | — | — | UNTESTED |
| NR-162 | 6.1 | Calcular razão normalizada pela frequência normalizada dividida por BPM | — | — | — | UNTESTED |
| NR-163 | 6.1 | Atribuir sinal positivo à razão normalizada | — | — | — | UNTESTED |
| NR-164 | 6.1 | Preservar atributos na conversão de grade temporal | — | — | — | UNTESTED |
| NR-165 | 6.1 | Admitir grade temporal mais fina que a maior unidade comum | — | — | — | UNTESTED |
| NR-166 | 6.1 | Deduzir magnitude da razão de BPM e UPM sem inferir sinal global | — | — | — | UNTESTED |
| NR-167 | 6.1 | Preservar equivalência temporal entre +r e -1 quando r é inteiro | — | — | — | UNTESTED |
| NR-168 | 6.1 | Refinar grade quando conversão de divisor não resulta em multiplicador inteiro | — | — | — | UNTESTED |
| NR-169 | 6.1 | Restringir conversão inversa elementar a divisor inteiro positivo | — | — | — | UNTESTED |
| NR-170 | 6.3 | Distinguir ponto de figura de separador e decimal | — | — | — | UNTESTED |
| NR-171 | 6.3 | Não atribuir operações algébricas à pontuação auxiliar | — | — | — | UNTESTED |
| NR-172 | 6.4 | Rejeitar declaração global dentro de unidade lexical | — | — | — | UNTESTED |
| NR-173 | 6.4 | Não redefinir índices implicitamente em declarações repetidas | — | — | — | UNTESTED |
| NR-174 | 7 | Permitir acordes, sequências, paralelos e repetições como itens S | conformance: acorde, paralelo, repetição, referências e seletores | — | — | PARTIAL |
| NR-175 | Seletores | Herdar contexto por família quando não houver seletor local | selectors: supressão individual e restauração do contexto superior | — | — | PARTIAL |
| NR-176 | Seletores | Rejeitar modificadores em blocos sem tons | — | selectors: índices inválidos, caixa e seletores sem objeto tonal | — | PARTIAL |
| NR-177 | Metadados | Não exigir metadados instrumentais para validade da composição | LEX-01 | — | — | PARTIAL |
| NR-178 | Metadados | Preservar resolução musical ao alterar metadados instrumentais | — | — | — | BLOCKED |
| NR-179 | Metadados | Não transpor altura por mudança de clave | — | — | — | BLOCKED |
| NR-180 | Metadados | Não redefinir referência acústica por afinação instrumental | — | — | — | BLOCKED |
| NR-181 | Metadados | Sinalizar incompatibilidade instrumental no adaptador | — | — | — | BLOCKED |
| NR-182 | Metadados | Não alterar música silenciosamente por incompatibilidade instrumental | — | — | — | BLOCKED |
| NR-183 | Metadados | Preservar metadados possíveis no intercâmbio | — | — | — | BLOCKED |
| NR-184 | Metadados | Explicitar perdas de metadados no intercâmbio | — | — | — | BLOCKED |

## Execução na quarta rodada

`npm test`: 20 testes passaram. `npm run test:third`: 13 testes passaram. `npm run test:all`: ambos os conjuntos passaram, e a auditoria classificou 30 PASS, 0 FAIL, 6 BLOCKED, 4 UNSPECIFIED e 2 SKIPPED. Esses totais são de casos, não de requisitos; a auditoria antiga mantém seus SKIPPED históricos de navegador/cobertura. A execução completa gerou saída temporária e o relatório pré-existente da terceira rodada foi restaurado. O conjunto e o relatório da terceira rodada permanecem não versionados no workspace, por isso o commit documental isolado depende dessa árvore de trabalho para reproduzir todas as referências.
