# NOTAM v0.1 — especificação preliminar

Data: 18/12/2026 (revisão de oitavas e duração). Português brasileiro. Pronúncia: notami.
Notação Ordenada de Tons por Álgebra Musical. Musical qualifica a álgebra e a finalidade da linguagem. A NOTAM existe por seus próprios fundamentos e em favor da música. Seu propósito é estabelecer uma ligação lógica entre a música e a programação musical, permitindo representar, organizar, transformar, validar e interpretar expressões musicais independentemente de plataformas, produtos e implementações.

## 1. Núcleo
A notação é sensível a maiúsculas e minúsculas. O alfabeto cromático, em ordem ascendente, é cCdDefFgGaAb: Dó, Dó sustenido/Ré bemol, Ré, Ré sustenido/Mi bemol, Mi, Fá, Fá sustenido/Sol bemol, Sol, Sol sustenido/Lá bemol, Lá, Lá sustenido/Si bemol, Si. A distinção enarmônica para edição de partituras fica em aberto.
p representa pausa, sem altura.

Um evento contém temporizador frontal em relação à referência do domínio, um ou mais grupos de tons e respectivas oitavas posteriores. 1e4 é Mi na quarta oitava com duração de uma unidade da referência do domínio. 5p é cinco unidades temporais de silêncio no domínio multiplicativo. Não se emprega posicionamento absoluto @ no núcleo sequencial. A posição resulta da composição.
Os temporizadores escritos são inteiros não nulos. O domínio selecionado determina multiplicação da unidade UPM ou divisão da pulsação BPM; as durações nominais resolvidas são positivas. Salvo indicação contrária, os exemplos desta especificação usam explicitamente ou por contexto demonstrativo o domínio multiplicativo; as regras de seleção estão na seção 6.1.


### Oitavas absolutas e duração dos eventos

Decisão autoral de 18/12/2026.

A oitava é um índice inteiro absoluto (…, -2, -1, 0, 1, 2, …), sem limite normativo de registro. Segue a numeração científica de alturas, na qual cada oitava começa em Dó e termina em Si. O sinal negativo imediatamente posterior ao grupo tonal ou bloco pertence à oitava, não ao domínio temporal nem a uma transposição relativa. Exemplos: `4c0`, `4c-1`, `4ceg-1ce0`, `4(c d e)-2`, `-4c-1`. A herança de oitava aceita os mesmos valores, inclusive zero; ausência de oitava não equivale a zero. Em temperamento igual com Lá4=440 Hz, a oitava -1 vai aproximadamente de 8,18 a 15,43 Hz, abaixo da referência convencional de 20 Hz; isso não fixa afinação normativa nem garante inaudibilidade em todas as condições. A validade tonal independe da faixa auditiva e da capacidade instrumental.

A magnitude n do temporizador pertence aos inteiros estritamente positivos, sem teto normativo. Para referências físicas positivas e finitas, cada evento com temporizador finito tem duração nominal racional, positiva e finita. No domínio multiplicativo não há duração máxima universal; no divisivo não há menor duração positiva universal. Nem duração zero nem infinita são admitidas. A duração de uma pausa não determina o encerramento da composição; a estrutura musical determina sua continuidade. A duração nominal de um evento tonal não depende de sua perceptibilidade, sustentação instrumental ou realização acústica. Limites de representação, memória, expansão ou reprodução de uma implementação devem ser declarados e diagnosticados, sem arredondamento, truncamento ou substituição silenciosa da fonte ou de sua semântica.

## 2. Acordes
A justaposição tonal é simultaneidade elementar: 1ceg4 é um acorde de uma unidade. Cada oitava encerra o grupo tonal anterior: 1ceg3ce4 é o Dó maior aberto do violão em afinação padrão (C3 E3 G3 C4 E4). A duração frontal vale para todos os grupos. A ordem textual não altera o conjunto de alturas simultâneas; a organização do acorde decorre das alturas efetivas. A multiplicidade de vozes, duplicações e atributos individuais permanecem abertas.

## 3. Blocos e árvores
Entre filhos musicais distintos dentro de blocos é obrigatório um separador de espaço em branco: um ou mais espaços, tabulações ou quebras de linha. No corpo externo, ponto e vírgula também separa estruturas completas, como uma quebra de linha. Não separar por espaço os componentes internos de um evento tonal (temporizador, grupos de tons e oitavas), nem os sufixos e prefixos contíguos exigidos pela gramática. A justaposição de tons dentro do evento representa simultaneidade; dígitos após tons são lidos como oitava, não como temporizador do próximo evento. Não inserir fronteiras por inferência da intenção autoral. Delimitadores estruturais e separadores de listas declarativas conservam suas funções próprias. Parênteses agrupam sucessivamente: (1c4 1e4) dura 2 unidades. Colchetes agrupam em paralelo: [2c3 (1e4 1g4)] dura 2 unidades. Filhos podem ser eventos ou blocos. Acordes elementares não exigem colchetes. Blocos paralelos têm origem temporal comum; sua duração nominal é o máximo das durações dos ramos. O comportamento acústico após o término nominal não integra esse cálculo.

Exemplos: `4(e f 8d 8a)4` resolve quatro eventos sucessivos; `4(ef)4` resolve um acorde E4 F4; `4(e8d8a)4` resolve um acorde E8 D8 A4. Em `ts(4(e f 8d 8a)4)`, a técnica abrange os quatro eventos segundo a extensão t/T. Não reinterpretar o acorde como sequência.

## 4. Herança
Magnitude do temporizador antes e oitava depois do bloco fornecem atributos aos descendentes que não os explicitam. 1(c d e)4 equivale a 1c4 1d4 1e4; 2(ceg)4 equivale a 2ceg4. 1(c d 2e f5)4 equivale a 1c4 1d4 2e4 1f5. O valor explícito prevalece; na herança aninhada, o ancestral mais próximo prevalece. Magnitude e domínio são herdados independentemente, conforme a seção 6.1. Pausas ignoram oitava. Sem atributos suficientes, um evento tonal não pode ser resolvido.

## 5. Repetição
O operador provisório ^N concatena N execuções da expressão precedente. 1ceg4^4 dura 4 unidades e difere de 4ceg4, que é sustentado. (1c4 2e4)^3 dura 9 unidades. N é inteiro positivo na proposta inicial. Repetição não se confunde com duração frontal; * não recebe função normativa.

## 6. Álgebra temporal
D(evento)=duração frontal resolvida; D(pausa)=duração frontal resolvida; D(sequência)=soma dos filhos; D(paralelo)=máximo dos filhos; D(B^N)=N vezes D(B). A conversão física usa a referência correspondente ao domínio efetivo. Afinação, mudanças de andamento e fechamento de compassos ainda exigem regras. Igualdade temporal não implica igualdade musical.

## 6.1 Dualidade temporal

### Referências, razão e domínios

BPM (B) é a frequência das pulsações por minuto, independentemente da métrica; UPM (P) é a frequência das unidades de referência por minuto. São grandezas positivas racionais exatas. Definem-se U+=60/P e U-=60/B, em segundos, quando a frequência correspondente estiver disponível.

R é a razão temporal sinalizada, não nula. Sua magnitude r=|R|=P/B relaciona as referências; seu sinal seleciona o domínio global. P=B×r e B=P/r. R não é um andamento nem uma duração. A magnitude pode ser racional positiva; uma razão inteira indica alinhamento de cada pulsação à grade multiplicativa. Uma grade que não alinhe a pulsação é permitida; o alinhamento métrico é uma etapa adicional quando necessário.

| Declarações | Resolução |
|---|---|
| BPM120 | domínio −, B=120; P e magnitude de R não determinados |
| UPM480 | domínio +, P=480; B e magnitude de R não determinados |
| BPM120 R12 | domínio +, P=1440 |
| BPM120 R-12 | domínio −, P=1440 |
| UPM480 R4 | domínio +, B=120 |
| UPM480 R-4 | domínio −, B=120 |
| BPM120 UPM480 R-4 | domínio −, consistente |
| BPM120 UPM480 | magnitude 4 dedutível; sinal indeterminado |

Se apenas uma frequência é declarada e R é omitido, o domínio global decorre da natureza da frequência (BPM: negativo; UPM: positivo). Isso não implica |R|=1 nem inventa a outra frequência. Se ambas são declaradas sem R, a magnitude é dedutível, mas não o domínio global: todos os eventos devem ter domínio explícito ou herdado de bloco explícito; caso contrário há ambiguidade. R sem frequência não estabelece duração física. Declarações redundantes devem satisfazer a relação exatamente. Um evento que use domínio sem frequência disponível é irresolúvel: declarar a frequência faltante ou R. Não derivar retroativamente a referência autoral a partir da normalização. UTR é o conceito de duração da referência de um domínio; MDUM é a unidade comum da representação normalizada. Não são cabeçalhos normativos nesta revisão. R substitui as propostas anteriores de DIV e T.

Para magnitude inteira n>0, D(+n)=n U+=60n/P; D(-n)=U-/n=60/(Bn). Zero é inválido. O sinal seleciona o espectro de autoria, não o sentido do tempo. D(+n)D(-n)=U+ U-=3600/(PB); a reciprocidade das razões normalizadas por suas respectivas referências é 1. Quando r=1, recupera-se a teoria de referência única. Em geral +1 e -1 não têm a mesma duração; D(+r)=D(-1) quando r é inteiro. A conversão de divisor d em multiplicador m na mesma grade é m=r/d; se não inteiro, refinar a grade. A conversão inversa de um multiplicador para divisor elementar só é possível se r/m for inteiro positivo. Uma nota de razão 3/2 da pulsação pode ser escrita como +3 com P=2B; isso não exige novos fundamentos.

### Escopo temporal e herança

Os sinais + e - são seletores absolutos, não inversores relativos. O escopo explícito mais próximo prevalece; fechar o bloco restaura o domínio exterior. Um sinal em evento vale para ele; um sinal em temporizador de bloco seleciona o domínio do bloco e fornece a magnitude herdável. Magnitude e domínio são resolvidos independentemente: o temporizador local substitui a magnitude herdada; sem sinal local, herda-se o domínio vigente, inclusive quando o temporizador vem de ancestral com sinal. A magnitude é distribuída antes da resolução física. Os sinais de domínio temporal não afetam oitavas, índices ou repetições. O sinal posterior de oitava tem função própria, conforme a seção 1.

Com BPM120 R1, 4(c -(d e) f)4 tem durações 4U+, U-/4, U-/4, 4U+ (total 8,5 U+). Com qualquer cabeçalho que resolva B, -(4(c d e)4), -4(c d e)4 e (-4c4 -4d4 -4e4) são equivalentes. Predefinições S são estruturas simbólicas: temporizadores sem sinal são resolvidos no domínio da invocação; sinais explícitos internos prevalecem nos seus escopos. Não há inversão relativa automática nem sintaxe *-1.

### Normalização temporal e métrica

Após heranças e resolução racional exata, a duração de uma sequência é a soma, a de um paralelo é o máximo e a repetição por N multiplica a duração por N. Posições são racionais não negativas; eventos têm duração positiva. Para um conjunto finito não vazio de valores temporais positivos a preservar, escreva-os em segundos como frações reduzidas p_i/q_i. Tome L=MMC(q_i), a_i=p_i×L/q_i, G=MDC(a_i). A maior unidade comum exata é MDUM=G/L segundos; a frequência normalizada é P_N=60/MDUM. Zeros não afetam o MDC. Preserve posições, durações, ataques e atributos relevantes; não confunda repetição com sustentação. Uma grade mais fina também é válida.

O BPM pode ser preservado como informação métrica sem exigir alinhamento inteiro. Quando se exige alinhamento da pulsação, inclua 60/B no conjunto de valores antes de determinar a MDUM, ou refine a grade preliminar: se P_N/B=a/b em termos reduzidos, P'_N=b×P_N; para frequências inteiras equivale a MMC(P_N,B). A magnitude de R normalizado é P'_N/B (ou P_N/B quando não se exige alinhamento); o sinal é positivo. Se não existe BPM, não se inventa R. A normalização não altera o andamento nem as durações autorais. A magnitude pode ser deduzida na normalização de uma obra escrita só com BPM, sem retroagir sobre a fonte.

Exemplo:
```text
BPM120
R1

-(4c4 3d4 2e4) +(2f4)
```
Durações 1/8, 1/6, 1/4 e 1 segundo; L=24, G=1; MDUM=1/24 s. P_N=120×12=1440.
```text
BPM120
R12

3c4 4d4 6e4 24f4
```
Total 37/24 s. Uma composição BPM120 com 4c4 4d4 2e4 1f4 equivale a UPM480 R4 com 1c4 1d4 2e4 4f4 (1 s). A fonte autoral permanece preservada. Limites numéricos e crescimento do MMC exigem política explícita; nunca arredondar silenciosamente.

## 6.2 Tonalidade, compasso e figura da pulsação

A declaração compacta K6c8 reúne modo maior (K), numerador 6, tônica c (Dó) e denominador 8. k6c8 indica modo menor. A tônica usa o alfabeto cromático sensível à caixa; K4F4 indica Fá sustenido maior em 4/4. A tonalidade é contexto harmônico, não proibição de cromatismos. K/k não é um evento nem altera alturas ou durações. A forma conjunta está consolidada; declarações parciais e mudanças locais permanecem em estudo.

A razão pode receber figura de pulsação como prefixo opcional: 4R12 indica semínima e razão positiva 12; 4.R-12 indica semínima pontuada e razão negativa de magnitude 12. O ponto após a figura é musical, não separador. A figura simples de denominador f vale 1/f de uma semibreve; com um ponto vale 3/(2f). O prefixo não altera |R|=UPM/BPM, a seleção de domínio ou a resolução dos temporizadores. R sem prefixo continua válido e não determina por si uma figura musical.

Para compasso N/d e figura de pulsação de valor v em semibreves, o número de pulsações por compasso é h=(N/d)/v. Sua duração nominal é h×60/BPM segundos; quando UPM e BPM coexistem, o comprimento na grade multiplicativa é h×|R|. Esses valores podem ser racionais; alinhamento inteiro e fechamento de ciclos são validações distintas. A indicação de figura não determina sozinha acentuação nem agrupamentos irregulares. Sem figura explícita, a duração do compasso não é obrigatoriamente inferida; convenções métricas implícitas ainda precisam de formalização.

Exemplo: BPM48 4.R3 K6c8 determina pulsação de semínima pontuada (3/8), duas pulsações por compasso, UPM=144, unidade=5/12 s, seis unidades por compasso e 2,5 s por compasso. BPM120 4R12 K6c8 determina pulsação de semínima, três pulsações por compasso, 36 unidades e 1,5 s por compasso; isso não equivale ao agrupamento composto usual do 6/8. Preservar a figura de pulsação e K/k ao normalizar, quando declarados, alterando apenas a razão e os temporizadores necessários. Clave e instrumentação não recebem novos identificadores nesta revisão.

## 6.3 Cabeçalho compacto e flexibilidade lexical

Identificadores com complemento de estrutura conhecida admitem justaposição: BPM48, UPM480, R3, 4.R3, K6c8. Dois-pontos são introdutores auxiliares opcionais entre o identificador e seu complemento; ponto e vírgula é terminador explícito opcional quando a estrutura já determina o fim da declaração. Assim BPM120, BPM:120, BPM120; e BPM:120; são equivalentes. Espaços, tabulações e quebras de linha separam unidades lexicais. Nas fronteiras obrigatórias entre expressões musicais, sua presença é significativa; substituir um separador por outro equivalente ou variar sua quantidade não altera a estrutura. Remover a fronteira pode alterar o significado ou invalidar a expressão. A capitalização é significativa. As declarações globais podem ocorrer em qualquer posição externa inequívoca do documento; cabeçalho é um conjunto lógico, não uma posição obrigatória. Não confundir ponto de figura pontuada, ponto decimal ou barra de razão com separadores auxiliares.

Listas I, X, T e S admitem parênteses externos, forma preferencial para explicitar seus limites, ou a forma aberta já prevista quando o término é inequívoco. Dois-pontos após o identificador são opcionais. Vírgulas no nível externo da lista separam itens, que podem ser compostos; em S, cada item pode conter uma sequência de expressões musicais separadas por espaço. Vírgulas internas a agrupamentos não separam itens externos. A quebra de linha e o ponto e vírgula são equivalentes como separadores de estruturas completas no nível externo; dentro de listas abertas, uma quebra após vírgula ou dentro de agrupamento balanceado é continuação. Dentro de blocos musicais, espaços em branco separam filhos, sem atribuir ao ponto e vírgula uma nova operação musical. A indentação não define escopo; a normalização preserva fronteiras e delimitadores. Não converter uma quebra de linha em ponto e vírgula indiscriminadamente dentro de estruturas incompletas.

Exemplos equivalentes:
```text
BPM120 4R4 K4c4 I(suave,intenso) X(alegre,sereno) S(4(c d e)4,2(g f e)4) i1 x2 (s1 s2)
```
```text
BPM120; 4R4; K4c4; I suave, intenso; X alegre, sereno; S 4(c d e)4, 2(g f e)4; i1 x2 (s1 s2)
```
```text
BPM120 4R4 K4c4 I: suave, intenso; X: alegre, sereno; S: 4(c d e)4, 2(g f e)4; i1 x2 (s1 s2)
```
A forma parentetizada é candidata à representação sintática canônica, não uma obrigação autoral.

Um parser especializado pode normalizar ':' para separação por espaço e ';' para um marcador de fim de declaração, representável por quebra de linha. A transformação deve ser contextual: reconhecer primeiro o identificador, os níveis de agrupamento e a posição do delimitador, preservando o término de listas abertas antes de reduzir espaços. Não substituir caracteres dentro de futuros textos literais ou de outros contextos em que tenham significado próprio. Dois-pontos não autorizam separar componentes arbitrários de um evento. A pontuação auxiliar não introduz operações algébricas. A normalização lexical/sintática preserva a estrutura; a normalização temporal opera depois da resolução semântica. A gramática de textos livres e escapes permanece aberta.

## 6.4 Independência posicional declarativa

A posição de uma declaração global não interfere na resolução da expressão musical, desde que suas dependências sejam determináveis, consistentes e acíclicas. BPM, UPM, R (incluindo figura de pulsação), K/k, I, X, T e S são declarações globais desta revisão: podem aparecer antes, depois ou entre expressões completas no nível externo do documento. O termo cabeçalho designa o conjunto lógico dessas declarações, não uma região textual obrigatória. Não se admitem declarações globais dentro de blocos musicais ou listas declarativas, nem entre um modificador e seu objeto ou dentro de uma unidade lexical. Mudanças locais de contexto musical são questão distinta, ainda aberta.

O analisador reconhece as declarações e expressões preservando os limites sintáticos, coleta as declarações globais do documento inteiro e mantém a ordem relativa das expressões musicais. Depois valida a consistência das declarações, resolve índices e dependências, aplica heranças e domínios e calcula a composição. Não se exige execução durante a leitura. Referências i, x, t e s podem anteceder as respectivas definições; referências internas a S podem apontar para itens posteriores ou anteriores, desde que não haja ciclos diretos ou indiretos nem índices inexistentes. A ordem dos itens dentro de cada lista permanece significativa: índices iniciam em 1. A posição e o escopo de aplicação de i/x/t, a ordem sequencial dos eventos e a hierarquia dos blocos continuam significativos. Declarações não possuem duração e não interrompem a sequência musical.

Declarações globais redundantes devem ser consistentes, nunca prevalecer por serem as últimas. Como regra conservadora desta revisão, declarações repetidas da mesma família só são aceitas quando semanticamente idênticas (inclusive ordem dos itens nas listas); não concatenar listas nem redefinir índices implicitamente. BPM, UPM e R devem satisfazer sua relação matemática quando coexistentes. Conflitos são erros, não mudanças locais de andamento ou tonalidade.

Exemplos equivalentes:
```text
BPM120 4R4 K4c4 I(suave,intenso) X(alegre,sereno) S(4(c d e)4,2(g f e)4) i1 x2 (s1 s2)
```
```text
i1 x2 (s1 s2) S(4(c d e)4,2(g f e)4) X(alegre,sereno) I(suave,intenso) K4c4 4R4 BPM120
```
A ordenação declarativa é livre; a ordenação composicional é significativa. A normalização sintática pode reunir declarações no início sem alterar a semântica. A fonte autoral permanece preservada.

## 7. Predefinições
Identificadores de declaração são distintos do alfabeto tonal por contexto. As listas I, X, T e S seguem as formas equivalentes da seção 6.3.
```text
BPM120
R4
I ataque,intenso
X alegre,eufórico
S 4(gfa)4,4(ae)4

i2 x1 (4e4 s1 s2 8f4 8g4)
```
I/i define/invoca intenção; X/x define/invoca expressão; S/s define/invoca expressões musicais reutilizáveis. Índices iniciam em 1. As referências temporais devem determinar inequivocamente a base conforme a seção 6.1. i2 e x1 são modificadores de estruturas musicais tonais, sem duração própria; s1 insere expressão com duração resolvida no contexto da invocação. O exemplo dura 28 unidades. Intenções e expressões exigem objeto tonal de aplicação, diretamente ou por bloco/referência. Um bloco constituído apenas por modificadores é inválido. A vinculação ao objeto tonal, a herança por família e a restauração de contexto seguem as regras de seletores de intenção e expressão abaixo; outras formas de persistência permanecem em estudo.
S pode representar acordes, sequências, paralelismo e repetições; suas magnitudes não sinalizadas são interpretadas no domínio da invocação, preservando sinais internos explícitos; s1^2 repete a expressão referenciada. Referências internas a S podem apontar a itens anteriores ou posteriores; ciclos diretos ou indiretos e índices inexistentes são rejeitados. Não há execução arbitrária de código.

## 8. Modificadores
A extensão t/T e a estrutura de transição possuem decisões autorais registradas na seção final desta especificação; o catálogo e a execução permanecem em consolidação.
Não há catálogo normativo de efeitos. r e v foram exemplos experimentais, não palavras reservadas. M/m é uma proposta de família indexada para efeitos parametrizados com identificadores semânticos padronizados, ainda não aprovada. Escopo, ordenação, caudas acústicas e parâmetros permanecem abertos. Preservar letras disponíveis e preferir famílias extensíveis a alocações individuais.

## 9. Conformidade
O núcleo estrutural deve ter interpretação inequívoca, duração verificável e referências resolvíveis. Intenção e expressão não garantem síntese idêntica em motores diferentes. Implementadores devem declarar capacidades e não silenciar incompatibilidades. Os casos publicados são especificações de teste, não testes já executados.

## Seletores de intenção e expressão: aglutinação, índice implícito e supressão

I e X são listas independentes, com itens indexados a partir de 1. Os seletores i e x não possuem duração e vinculam-se ao objeto tonal subsequente (evento, bloco ou referência tonal). As formas aglutinadas são abreviações dos seletores existentes, não novos operadores:

| Forma | Expansão |
|---|---|
| `ix1` | `i1 x1` |
| `ix2` | `i2 x2` |
| `i1x2` | `i1 x2` |
| `x2i1` | `x2 i1` |
| `i0` | Ausência explícita de intenção |
| `x0` | Ausência explícita de expressão |
| `ix0` | `i0 x0` |
| `i0x2` | Supressão de intenção e aplicação da expressão 2 |

A forma ixN distribui o mesmo índice N independentemente às duas famílias; não cria uma lista de pares nem exige listas de igual comprimento. Cada índice positivo deve existir na lista correspondente. A aglutinação de seletores distintos preserva a semântica da forma separada. Para evitar ambiguidade, seletores contraditórios da mesma família no mesmo prefixo são rejeitados; redundâncias semanticamente idênticas são admitidas.

i ou x sem índice equivale ao índice 1 somente quando a lista correspondente possui exatamente um item. ix sem índice equivale a i1 x1 somente quando ambas possuem exatamente um item. Lista ausente ou com múltiplos itens torna a seleção implícita irresolúvel. A resolução ocorre após a coleta de todas as declarações globais, inclusive quando as listas aparecem após o uso.

O índice zero é reservado como seletor explícito de ausência, não como item de I/X. i0 e x0 interrompem somente a herança de sua própria família, inclusive se a lista correspondente estiver ausente; ix0 interrompe ambas. A ausência de seletor mantém o contexto herdado; um seletor zero constitui uma decisão explícita e distinta. O escopo explícito mais próximo prevalece por família. Uma seleção positiva interna pode restabelecer o atributo em um escopo suprimido; ao sair do objeto, o contexto exterior é restaurado. A supressão (negativa de aplicação) não inverte o significado do descritor, não exige interpretação acústica neutra e não altera altura, duração, domínio temporal ou outros atributos. Não se atribui função normativa a ! nem a índices negativos. O zero continua inválido como temporizador, índice S ou quantidade de repetição.

Exemplo:

```text
BPM120 4R4
I(suave,intenso)
X(alegre,sereno)

ix1 (4c4 i0 4d4 x0 4e4 ix0 4f4 4g4)
```

| Evento | Intenção | Expressão |
|---|---|---|
| C4 | suave | alegre |
| D4 | ausente | alegre |
| E4 | suave | ausente |
| F4 | ausente | ausente |
| G4 | suave | alegre |

As regras valem para estruturas S no contexto de invocação, blocos sequenciais e paralelos, sem vazamento entre irmãos. Modificadores, inclusive seletores zero, exigem objeto tonal; não são eventos independentes. A normalização sintática pode expandir aglutinações e índices implícitos, mas deve preservar supressões explícitas e a fonte autoral. A interpretação acústica e as futuras formas de persistência além do objeto continuam abertas.

### Restauração imediata do contexto superior

Ao encerrar um objeto ou bloco interno, restaura-se imediatamente o contexto efetivo de seu bloco superior imediato, separadamente para i e x. Não se retorna necessariamente ao contexto global, nem ao último índice aplicado a um evento interno. Cada entrada de escopo preserva o contexto exterior e cada saída o restaura; não há propagação residual entre irmãos. Se um bloco superior possui supressão explícita, a saída de um bloco interno que reativou um atributo restaura essa supressão. Esta regra vale em qualquer profundidade, para sequências, paralelismo e invocações S.

Exemplo: `I(suave,intenso) X(sereno,alegre) ix1 (4c4 ix2 (4d4 ix0 (4e4 4f4) 4g4) 4a4)`, com referência temporal válida. Os pares de índices efetivos são (1,1), (2,2), (0,0), (0,0), (2,2), (1,1). Zero representa ausência explícita, não um item da lista.

## Independência dos metadados instrumentais e de apresentação

A NOTAM representa a composição musical independentemente do instrumento e da forma de apresentação. Instrumento, clave, afinação instrumental (disposição das cordas), corda, casa, digitação, autoria e título podem ser registrados como metadados opcionais, associados ao documento, a estruturas ou a eventos. Não constituem dependências para a validade ou resolução algébrica da expressão musical. Não se reserva nesta revisão uma sintaxe própria para esses campos; seu formato de associação e intercâmbio permanece em estudo.

Se N é a composição, M são seus metadados e R_res é a função de resolução musical, então R_res(N,M) = R_res(N). A adição, alteração ou remoção de M preserva alturas, ataques, durações nominais, relações estruturais e atributos interpretativos resolvidos. Metadados podem orientar a apresentação, a seleção de recursos instrumentais ou a realização acústica, sem redefinir a composição. A igualdade não exige identidade de timbre ou forma de onda. A clave não transpõe as alturas explícitas da NOTAM; a afinação instrumental não redefine a referência acústica das alturas.

Por exemplo, em violão de afinação padrão, Mi4 pode ser tocado na primeira corda solta, segunda corda na casa 5 ou terceira corda na casa 9. A expressão 4e4 permanece a mesma. O músico ou adaptador de tablatura escolhe a digitação adequada; uma indicação opcional de corda/casa não substitui a altura escrita. Incompatibilidades instrumentais devem ser sinalizadas pelo adaptador, sem alterar silenciosamente a música.

Metadados devem ser preservados quando possível no intercâmbio; perdas ou incompatibilidades devem ser explicitadas. A ausência de metadados não invalida a composição. A distinção entre composição, interpretação (incluindo I/X) e apresentação instrumental permanece fundamental. A NOTAM não depende de editor, sintetizador ou plataforma.

## Modelo geral dos modificadores — esclarecimento autoral de 18/12/2026

I/i, X/x e T/t são famílias independentes de intenção, expressão e técnica. As listas globais I, X e T são ordenadas, indexadas a partir de 1 e podem ser referenciadas antecipadamente. Cada família admite seleção por índice; T também possui códigos convencionados (ts staccato, tv vibrato, tt tremolo, tS slide). I e X receberão futuramente tabelas próprias de códigos usuais da prática musical; nenhum código novo fica reservado por esta decisão.

O modificador abrange todo o objeto delimitado, inclusive descendentes, respeitando a natureza da influência e a estrutura do alvo: sucessão (), simultaneidade [] ou relação {}. O aninhamento não bloqueia a influência externa. Seleções I/X internas substituem a seleção herdada da própria família conforme as regras existentes; técnicas aninhadas acumulam qualificações compatíveis, sem presumir ordem de processamento acústico. Em `ts(tS{8a4 8c4} 8d4 8f4)`, staccato abrange os quatro eventos e slide liga A4 a C4; a compatibilidade e a realização sonora não são deduzidas dessa abrangência.

i0, x0 e t0 suprimem a influência herdada da respectiva família no objeto, inclusive sem lista declarada. t0 suprime todas as técnicas herdadas, convencionadas ou indexadas, não apenas a última. Uma aplicação interna explícita pode restabelecer influência; ao sair, restaura-se o contexto superior imediato, sem vazamento entre irmãos. Zero não é item de lista. Não se altera a duração nominal, a altura, a estrutura nem outra família pela supressão. A supressão seletiva por identidade, a incidência de relações que cruzem uma região suprimida e colisões de zero com seletores positivos no mesmo prefixo técnico permanecem questões de formalização, sem inferência automática.

Aglutinação e aninhamento são admitidos conforme a natureza das famílias; para t, cada sequência máxima de dígitos representa um índice (t12 não é t1+t2). A equivalência de atributos efetivos não exige identidade de árvore nem equivalência acústica. Parâmetros, compatibilidade, execução e gramática integrada permanecem em consolidação.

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

I/i e X/x permanecem descritores autorais independentes. Técnicas pertencem à própria notação Code; interfaces que usam as quatro linhas Code, Letra, Intenção e Expressão não devem acrescentar uma quinta linha. Metadados instrumentais permanecem externos. Capacidade acústica não determina validade estrutural; preservar informação e diagnosticar incompatibilidades.

Estado: decisão estrutural aprovada; extensão gramatical e temporal ainda em consolidação, não implementada nem homologada nesta revisão. A base v0.1 existente continua válida. Ver [registro da extensão](transicoes.md).
