# NOTAM t/T — proposta normativa pendente de aprovação

**Estado: proposta para revisão; não integra a especificação v0.1, não está implementada e não define prazo de adoção.** Revisão baseada na proposta `e7c8600`, sobre o código `27f0698`; fontes existentes: [especificação](../especificacao-v0.1.md), [gramática preliminar](../gramatica.md), [evolução](../evolucao.md) e [legado](../expressao-grade-legado.md). A palavra “deve” abaixo descreve o comportamento proposto, condicionado à aprovação.

## 1. Modelo e separação

Uma composição permanece uma árvore de eventos, sequências, paralelos, repetição e referências. Uma aplicação técnica adiciona à árvore um nó `Aplicação(listaOrdenadaDeDescritores, objeto, escopo, origem)`; cada descritor tem identidade semântica, parâmetros opcionais e proveniência textual. Não altera a árvore tonal nem deduz instrumento. I/i são intenção, X/x expressão autoral, T/t técnica e metadados são externos. X(`vibrato`) não cria técnica. Instrumento nunca é obrigatório no token tonal.

Definimos por proposta um conjunto **simultâneo de qualificações declarativas**, não uma cadeia de transformações acústicas: `tsv(4e4)` anexa staccato e vibrato ao mesmo objeto, sem determinar ordem de processamento. A escrita `tvs` tem o mesmo conjunto semântico, mas a fonte e ordem original são preservadas. Não se declara comutatividade de realizações: execução que dependa de ordem requer regra explícita de cada par ou diagnóstico de realização não resolvida. Aninhamento conserva nós e hierarquia; não é achatado automaticamente, mesmo quando os conjuntos efetivos coincidam.

## 2. Convenções candidatas

| Escrita | Identidade candidata | Natureza | Justificativa e ressalva |
|---|---|---|---|
| `ts` | staccato | por evento | s de staccato; não confundir com referência `s` após um `t` completo |
| `tv` | vibrato | por evento/intervalo de evento | v de vibrato; frequência e amplitude não presumidas |
| `tt` | tremolo | por evento | t de tremolo; não determina número de ataques nem subtipo |
| `tS` | slide | relação entre eventos | S maiúsculo distingue do s minúsculo; mnemônico discutível e dependente de aprovação |
| `t1` | item 1 de T | conforme definição | índices positivos, separados do namespace das letras |
| `tsv` | staccato + vibrato | composição simultânea | duas letras de código fixo após um único t; sem precedência acústica |

**Aprovação parcial:** o autor aprovou `ts`=staccato, `tv`=vibrato, `tt`=tremolo, `tS`=slide e `tN`=item N de T para prosseguir a revisão; não aprovou ainda a extensão normativa integral. Aglutinação e aninhamento, os delimitadores, Code e a independência de I/X também foram aprovados em princípio. Outros códigos curtos dependem de aprovação. Nesta revisão **propõe-se** ler cada sequência máxima de dígitos como um único índice e cada letra como um código convencional: `t1v`=[índice 1,v], `tv1`=[v,índice 1], `t12v`=[índice 12,v], `t1s2`=[índice 1,s,índice 2]. A validade dos índices e das técnicas é posterior ao reconhecimento lexical. Não há separador implícito entre dígitos: `t12` significa apenas 12, não 1 e 2. `t0` continua inválido e não tem significado de supressão aprovado; não há índice implícito.

## 3. Declarações e parâmetros

`T: vibrato(rate=5Hz,depth=20ct),staccato;` declara dois itens. `t1(4e4)` aplica o primeiro. T é global ao nível externo, coletada antes da resolução; pode ocorrer após a referência, inclusive entre expressões completas. Índices iniciam em 1; fora do intervalo e zero são erros. Declarações repetidas T só são aceitas se itens e parâmetros forem semanticamente iguais e na mesma ordem; conflitos não reordenam nem concatenam. I/X/S e T mantêm namespaces distintos. A presente proposta exige `T:` e `;` para T; não estende automaticamente as variantes abertas, multilinha ou parentetizadas de I/X/S. Referências em T, aliases e recursão não são definidos: T é uma lista de instâncias de identidades, não macro nem código executável. Propõe-se um registro versionado: nomes globais padronizados e nomes qualificados `ext.organizacao.tecnica`; cada perfil declara versão, autoridade, tipos de alvo e esquema de parâmetros. O prefixo curto é opcional e permanece separado do nome. Um aplicativo pode reconhecer uma identidade sem conseguir executá-la. A sintaxe de declaração por nome e suas restrições constam na gramática.

Parâmetros são propostos em T, no máximo uma vez por nome, e não em `tv` diretamente; `t1(...) T: vibrato(rate=5Hz,depth=20ct);` é válido após coleta. O perfil mínimo proposto para vibrato aceita `rate` racional positivo em Hz e `depth` racional não negativo em cent; ambos opcionais e independentes. Ausência significa **não especificado**, não zero nem um padrão fixo; executor pode escolher realização, mantendo a ausência. O invólucro sintático de parâmetros é extensível: nome `=`, número racional com sinal opcional e unidade opcional; o esquema versionado de cada identidade define nomes, unidades, presença e domínios. O primeiro esquema definido permanece somente rate/depth de vibrato. Bend, intensidade e curva requerem esquemas próprios e ainda não têm semântica aprovada. Quando a identidade e a versão de seu esquema completo são conhecidas, parâmetro não permitido, unidade inadequada, denominador zero, nome repetido ou domínio inválido é erro semântico. Quando a identidade ou a versão necessária do esquema não estiver disponível, nome e parâmetros sintaticamente bem formados são preservados como não resolvidos, não reinterpretados, descartados nem executados; sua validade musical depende do perfil que falta. Parâmetros de sintetizador não são implicados.

## 4. Objetos, escopo e tempo

Uma aplicação é `t` + seletor imediatamente seguido de um bloco musical `(...)` ou `[...]`; o delimitador conserva respectivamente sequência e paralelo. O bloco é o objeto inteiro, inclusive repetição interna e referências expandidas. O prefixo técnico não consome tempo, nem converte pausa em nota. `ts(4e4)` contém um bloco sequencial de um evento; `ts[4c4 4e4]` tem dois ramos simultâneos. O corpo não vazio deve conter pelo menos um evento tonal após resolução; uma pausa intermediária é mantida, não recebe técnica por evento. Um acorde elementar é um evento com várias alturas; staccato/vibrato/tremolo aplicam-se ao acorde como evento e não produzem automaticamente parâmetros distintos por altura. Nenhuma semântica de voz persistente além do objeto é criada: uma voz pode ser abrangida apenas por um bloco explícito.

Para s/v/t, percorrem-se os descendentes tonais do objeto; paralelos recebem qualificação em seus próprios ramos, sem vazamento. Blocos internos preservam hierarquia. O nó externo mantém-se junto ao objeto; as anotações efetivas em folhas são derivadas para execução, não substituem a árvore. Em `ts(4c4 tv(4d4))`, C tem s, D tem s e v. Em `ts[4c4 4e4]`, ambas as notas têm s, a duração continua máximo dos ramos. Uma referência S é resolvida no contexto da chamada e suas aplicações internas permanecem aninhadas; declarações T são coletadas globalmente. Em `ts((4c4 4d4)^2)`, os quatro ataques recebem s; em `ts(4c4 4d4)^2`, o nó de aplicação inteiro se repete duas vezes. A árvore preserva a diferença.

Para `S`/slide, a unidade é o **conjunto sequencial**: deve conter pelo menos dois eventos tonais consecutivos monofônicos, sem pausa ou bifurcação paralela, após expansão de S e de repetições internas. Cada par adjacente forma uma relação dirigida; cada evento intermediário é origem e destino de relações distintas. A relação usa as alturas dos eventos como extremos e não cria eventos adicionais. No primeiro perfil revisado propõe-se restringir slide a sequências monofônicas com pelo menos dois eventos sem pausa ou bifurcação. Isso é limite do perfil, não proibição permanente da linguagem: acorde, paralelo, voz independente e slide de entrada/saída requerem regra explícita de correspondência ou âncora externa. Alturas iguais produzem relação com extremos iguais e direção não determinada neste perfil; não é vibrato nem alteração presumida, e sua realização exige diagnóstico. Nas alturas ordenáveis pela referência tonal vigente, Dó→Ré é ascendente e Ré→Dó descendente; o desenho da curva permanece aberto. Em `tS(4c4 4d4 4e4)`, há relações C→D e D→E, não três slides independentes.

Durações e ataques **notacionais** seguem a álgebra v0.1 e não são modificados pelos nós deste perfil. Staccato pode alterar duração percebida, vibrato/slide a realização da altura, tremolo a realização/timbre, sem alterar eventos notados. Isso não define nem impede que futuras estruturas de ornamento tenham eventos temporais próprios; tais estruturas não serão inseridas silenciosamente por esta proposta. O tempo sonoro efetivo, caudas, curva e divisão de articulação permanecem não especificados.

## 5. Compatibilidade, incompatibilidades e preservação

A análise ocorre em cinco camadas independentes: (1) léxico, (2) sintaxe, (3) semântica da composição e escopo, (4) compatibilidade com instrumento, se conhecido, (5) capacidade do motor. `ts(4c4)` pode ser válido nas três primeiras camadas mesmo se o instrumento não sustentar articulação audível; isso requer diagnóstico de capacidade, não altera a validade da fonte. Ausência de metadado instrumental torna compatibilidade não determinada, não inválida. Um executor que desconheça uma identidade versionada deve preservar fonte, identidade e parâmetros e sinalizar não execução; não remover nem simular silenciosamente.

Átomos idênticos com parâmetros idênticos no mesmo prefixo são redundantes e aceitos com um conjunto efetivo e fonte preservada; duas instâncias aninhadas permanecem dois nós. Instâncias da mesma identidade com parâmetros diferentes no mesmo objeto são conflito sem resolução implícita; combinações ainda sem regra de compatibilidade são **não resolvidas**, não declaradas inválidas apenas por ausência de implementação. Nenhuma substituição silenciosa ou precedência universal é permitida. A revisão propõe aceitar `tSv(4c4 4d4)` e `tvsS(4c4 4d4)`: v e s qualificam cada evento tonal, S cria relação C→D no mesmo domínio. A ordem textual não determina ordem acústica. Se um alvo não satisfaz a aridade exigida, há incompatibilidade semântica do perfil, não erro de segmentação; incompatibilidade instrumental e incapacidade de síntese são diagnósticos posteriores. A validade musical de uma combinação não significa que sua realização conjunta seja determinada.

## 6. Representação e aprovação

A linha Code representa prefixo, parênteses/colchetes e abrangência sobre os eventos, inclusive aninhamento; Letra, Intenção e Expressão continuam separadas, sem quinta linha. Na partitura um adaptador pode usar símbolo convencional de articulação ou linha de relação quando houver correspondência comprovada, e texto/colchete de abrangência caso contrário; não confundir grafia com efeito. Na grade, marcadores sobre Code e faixas de extensão indicam início/fim e relações, sem mover eventos. A representação intermediária inclui nós de aplicação, referências resolvidas, identidade, parâmetros tipados, alvo, origem, aninhamento e diagnósticos; eventos de reprodução carregam anotações efetivas e relações com IDs de origem/destino, sem achatar informação da árvore. Uma conversão que não suporte a técnica sinaliza perda e conserva extensão quando possível.

As correspondências s/v/t/S e tN, aglutinação, aninhamento, delimitadores, Code e independência de I/X estão aprovadas somente para prosseguimento. Segmentação de índices, semântica de escopo misto, aridade de slide, duplicação, supressão, registro, parâmetros, política de conflitos e sintaxe de T continuam dependentes de aprovação normativa integral. O plano de testes e os exemplos são propostas, não evidência de implementação. Impacto: os 184 requisitos inventariados em `reports/NOTAL-NORMATIVE-REQUIREMENTS.json` permanecem com IDs, estados e denominador históricos; nenhuma alteração automática. Após aprovação, criar requisitos e testes versionados adicionais, revisar em especial NR-128, NR-137, NR-138, NR-140–153 e NR-175 para interação, sem reclassificar automaticamente os anteriores.

## 7. Supressão localizada e extensibilidade: questões de revisão

Uma passagem interna sem staccato sob `ts(4c4 4d4 4e4)` exige, musicalmente, interromper a qualificação para um objeto delimitado. Não há forma aprovada nesta revisão. Na ausência de supressão, a escrita `ts(4c4 4d4) 4e4` representa os alvos desejados, mas altera a hierarquia autoral; com notas após a exceção, `ts(4c4) 4d4 ts(4e4)` fragmenta o escopo. É alternativa, não equivalência de AST. Um futuro nó abstrato `Supressão(identidade, objeto)` poderia interromper apenas essa identidade, preservar outras técnicas e restaurar o contexto externo ao sair; não há sintaxe concreta, não se adota `t0`, nem se altera i0/x0. A escolha entre interrupção e exclusão de uma técnica local depende de contexto e deve ser aprovada.

O registro proposto reconhece categorias distintas: abreviatura convencional (`s`), nome padronizado (`staccato`), instância declarada (`t1`), nome de perfil (`ext.organizacao.tecnica`) e suporte do aplicativo. Nenhuma abreviatura é criada automaticamente para um nome. Um registro externo contém metadados declarativos, não funções, scripts, rede ou código; o parser preserva nomes e parâmetros desconhecidos em uma AST opaca. Essa estratégia não garante semântica de um perfil ausente, nem fixa o mecanismo de obtenção/versionamento do registro, que depende de aprovação. Conflitos de versão ou identidade homônima devem ser diagnosticados; não substituir uma identidade por outra.

## 8. Casos relacionais além do primeiro perfil

| Caso | Primeiro perfil proposto | Questão para uma extensão futura |
|---|---|---|
| Ascendente / descendente | Duas notas consecutivas monofônicas: extremos determinam direção, sem fixar curva ou tempo de transição | Definir execução quando escala, afinação ou percurso não forem determinados. |
| Mesma altura | Dois ataques e relação são preservados; direção e realização não resolvidas | Aprovar se o gesto é permitido e como qualificá-lo, sem substituí-lo por vibrato, ligadura ou pausa. |
| Entrada / saída | Uma nota isolada não satisfaz a aridade; primeiro perfil rejeita o alvo | Definir âncora de origem/destino externa, intervalo ou direção, e representação gráfica; não inventar altura inicial/final. |
| Acorde para acorde ou nota | Não resolvido no perfil monofônico; rejeição é apenas do perfil | Requer relação explícita por altura/voz e tratamento de multiplicidades; não parear por ordem textual nem pela altura mais próxima sem regra aprovada. |
| Vozes independentes | Paralelo como alvo de S não é aceito pelo primeiro perfil | Definir identificadores estáveis de voz e relações por ramo; não ligar implicitamente ramos simultâneos. |
| Slide com vibrato | `tSv(4c4 4d4)`: S liga C→D e v qualifica ambas as notas | Definir, por combinação e executor, como a modulação interage com a transição; não presumir ordem de processamento. |

Nenhuma linha dessa tabela altera durações ou ataques notacionais. “Rejeição pelo primeiro perfil” é diagnóstico de alvo fora do perfil, não juízo universal de impossibilidade musical; em outra versão uma estrutura mais rica pode preservá-lo como não resolvido.

## 9. Matriz de decisões e histórico

A proposta original `e7c8600` rejeitava mistura de alvos e de índices/letras. Esta revisão substitui essas restrições **na proposta**, sem alterar a norma v0.1.

| Decisão | Justificativa | Alternativa | Impacto | Estado |
|---|---|---|---|---|
| `ts/tv/tt/tS`, `tN` | correspondências escolhidas pelo autor | outras letras | diferencia caixa e preserva origem | Aprovada para revisão, não norma integral |
| Aglutinar e aninhar | economia e hierarquia | apenas nós aninhados | árvore e origem textual preservadas | Aprovada em princípio |
| `()` sequência; `[]` paralelo; `{}` reservado | manter álgebra | novas chaves | nenhum quinto tipo de bloco | Aprovada em princípio |
| Code; I/X independentes | separação semântica | quinta linha; interpretar X por nome | UI deve conservar quatro linhas | Aprovada em princípio |
| Misturar S com s/v/t | cada técnica usa seu próprio alvo no mesmo domínio | rejeitar ou impor ordem | exige análise por técnica e por alvo | Proposta, aprovação pendente |
| Máxima sequência de dígitos é índice | segmentação determinística | apenas letras ou índice puro; separadores explícitos | `t12` é 12, `t1s2` é 1,s,2 | Proposta, aprovação pendente |
| Registro padronizado/qualificado | extensão sem gastar símbolos nem executar código | lista fechada ou identificadores sem namespace | exige identidade, versão e preservação opaca | Proposta, aprovação pendente |
| Supressão por identidade | exceção local musical | fragmentar escopo; `t0` genérico | AST e restauração por escopo | Necessidade identificada; sintaxe e semântica pendentes |
| Slide monofônico no primeiro perfil | evitar pareamento arbitrário | inferir pares em acordes/vozes | casos mais ricos ficam não especificados | Proposta, aprovação pendente |
| Alvos iguais sem direção | preservar fato estrutural sem inventar gesto | rejeitar ou atribuir vibrato | diagnóstico de realização | Proposta, aprovação pendente |
| Esquemas de parâmetros por identidade | extensibilidade musical | rate/depth universal; opções de sintetizador | perfil ausente fica não resolvido | Proposta, aprovação pendente |

Não há aprovação de compatibilidade acústica universal ou da conversão de legados. O parecer final requer gramática integrada, revisão musical, compatibilidade de versões e testes independentes; os 184 requisitos históricos não são alterados.
