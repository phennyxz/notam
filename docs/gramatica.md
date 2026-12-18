# Gramática preliminar (não normativa)

Esboço EBNF para orientar o futuro analisador; não é uma gramática completa ou executável. Entre filhos musicais distintos dentro de blocos é obrigatório um separador de espaço em branco: um ou mais espaços, tabulações ou quebras de linha. No corpo externo, ponto e vírgula também separa estruturas completas, como uma quebra de linha. Não separar por espaço os componentes internos de um evento tonal (temporizador, grupos de tons e oitavas), nem os sufixos e prefixos contíguos exigidos pela gramática. A justaposição de tons dentro do evento representa simultaneidade; dígitos após tons são lidos como oitava, não como temporizador do próximo evento. Não inserir fronteiras por inferência da intenção autoral. Delimitadores estruturais e separadores de listas declarativas conservam suas funções próprias. A análise léxica precisa preservar capitalização e distinguir declarações globais de expressões musicais, independentemente da posição.

```ebnf
tom = "c" | "C" | "d" | "D" | "e" | "f" | "F" | "g" | "G" | "a" | "A" | "b" ;
digito = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" ;
inteiro = digito, { digito } ;
sinal = "+" | "-" ;
duracao = [ sinal ], inteiro ;
oitava = [ "-" ], inteiro ;
grupo = tom, { tom }, [ oitava ] ;
evento = [ duracao ], ( "p" | grupo, { grupo } ) ;
sequencial = "(", lista, ")" ;
paralelo = "[", lista, "]" ;
bloco = [ duracao ], ( sequencial | paralelo ), [ oitava ] ;
dominio_local = sinal, ( sequencial | paralelo ) ;
referencia = "s", inteiro ;
modificador = seletor_duplo | seletor_simples, [ seletor_simples ] ;
seletor_duplo = "ix", [ indice_ix ] ;
seletor_simples = ("i" | "x"), [ indice_ix ] ;
indice_ix = "0" | inteiro ;
expressao = { modificador, espaco }, ( evento | bloco | referencia | dominio_local ), [ "^", inteiro ] ;
lista = expressao, { espaco, expressao } ;
espaco = branco, { branco } ;
branco = " " | ? tabulação ? | ? quebra de linha ? ;
```

Restrições semânticas: temporizador inteiro não nulo, sem frações ou decimais na escrita; duração resolvida racional positiva; índices de S e repetições positivos; índices de i/x não negativos, com zero reservado à supressão; resolver herança antes de calcular duração. Agrupar tons contíguos maximamente até a oitava ou fim do evento; a produção grupo isoladamente admite partições equivalentes, que o lexer deve eliminar. Rejeitar valores ausentes sem herança. Limites computacionais de implementação, a gramática integrada de cabeçalho, descritores e modificadores ainda não está fechada. Modificadores i/x exigem objeto tonal (evento, bloco ou referência que contenha tons); blocos exclusivamente de modificadores e modificadores sem objeto são inválidos. A herança de i/x é resolvida por família no objeto tonal, com restauração ao sair; outras formas de persistência permanecem abertas. Não usar esta gramática como promessa de compatibilidade futura.

O índice de oitava é absoluto e admite zero e negativos, inclusive em sufixos de blocos. O sinal de oitava deve estar contíguo aos dígitos e ao grupo tonal ou delimitador de fechamento; o sinal frontal de duração mantém sua função temporal. `-4c-1` distingue ambos. Espaço separa expressões: `4c0 -4e4` não é uma oitava composta. O temporizador tem magnitude positiva sem teto normativo; zero, frações e decimais continuam inválidos. Oitava ausente requer herança, não valor zero implícito. Ver seção 1 da especificação. A produção continua preliminar; não constitui prova de ausência de colisões.

## Cabeçalho temporal

```ebnf
racional = inteiro, [ ( "." | "/" ), inteiro ] ;
frequencia = ( "BPM" | "UPM" ), racional ;
figura = inteiro, [ "." ] ;
razao = [ figura ], "R", [ sinal ], racional ;
ton_metrica = ( "K" | "k" ), inteiro, tom, inteiro ;
declaracao_fixa = frequencia | razao | ton_metrica ;
```

Valores físicos e magnitude de R positivos, denominador não nulo, aritmética racional exata. R seleciona domínio e relaciona UPM/BPM. BPM isolado implica negativo, UPM isolado positivo, ambos sem R não determinam domínio global. R sem frequência não basta. Cada evento deve resolver sua referência; rejeitar inconsistências. Complementos fixos admitem justaposição ou introdutor auxiliar; terminador explícito é opcional. As produções compactas acima representam a forma lexical normalizada. Espaço ou quebra de linha separa declarações completas. A figura opcional antes de R é denominador rítmico positivo (figuras binárias usuais); um ponto multiplica seu valor por 3/2. K/k seleciona modo maior/menor; numerador e denominador positivos (denominador métrico binário na convenção inicial). A tônica é um único tom. K/k não muda o alfabeto tonal nem o cálculo físico. Exemplo: BPM48 4.R3 K6c8.

## Domínio e herança

Sinal em evento ou bloco seleciona domínio absoluto. Um temporizador sinalizado de bloco fornece magnitude e domínio, mas descendentes podem selecionar outro domínio sem substituir a magnitude. Escopo explícito mais próximo prevalece; restaurar ao sair. -4(c d e)4, -(4(c d e)4) e (-4c4 -4d4 -4e4) são equivalentes. Referências S são resolvidas no contexto de invocação, preservando sinais internos. A resolução antecede a álgebra composicional. Ver [Teoria da Dualidade Temporal](dualidade-temporal.md).

## Cabeçalho compacto e flexibilidade lexical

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

### Esboço das alternativas de listas

```ebnf
lista_declarada = identificador_lista, [ introdutor ], ( lista_fechada | lista_aberta ) ;
identificador_lista = "I" | "X" | "T" | "S" ;
itens = item, { ",", item } ;
lista_fechada = "(", itens, ")", [ terminador ] ;
lista_aberta = itens, terminador ;
terminador = ";" | fim_linha_externo ;
introdutor = ":" ;
```
Espaços opcionais são tratados lexicalmente nas fronteiras permitidas. A lista fechada possui parênteses próprios, distintos dos blocos musicais internos. Para S, cada item é uma lista de expressões musicais; para I/X/T, descritores da respectiva família. O lexer deve distinguir a forma aberta que começa por um bloco musical da forma fechada por seu contexto e limites; não escolher silenciosamente entre interpretações distintas. Na forma aberta de S, um parêntese inicial pode pertencer ao primeiro item. Sintaxe de descritores textuais e escapes ainda não fechada.

## Independência posicional declarativa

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

### Documento (esboço estrutural)

```ebnf
documento = elemento_externo, { separacao_externa, elemento_externo } ;
elemento_externo = declaracao_global | expressao ;
declaracao_global = declaracao_fixa | lista_declarada ;
```
Separação externa respeita os limites de cada declaração e expressão. Uma lista aberta exige terminador conforme as regras anteriores. Modificadores e seus objetos compõem uma expressão indivisível para esta finalidade. A validade das dependências é semântica, não restrição de ordem textual da gramática.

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

### Fronteiras lexicais dos seletores

Reconhecer ix como forma dupla quando seguido de índice ou fronteira de seletor; reconhecer i1x2 e x2i1 como dois seletores simples contíguos. Preservar a fronteira com o objeto tonal; as formas separadas por espaço continuam válidas. Não interpretar ixN como identificador de uma terceira lista. A expansão dos índices omitidos depende das declarações globais já coletadas.

### Restauração imediata do contexto superior

Ao encerrar um objeto ou bloco interno, restaura-se imediatamente o contexto efetivo de seu bloco superior imediato, separadamente para i e x. Não se retorna necessariamente ao contexto global, nem ao último índice aplicado a um evento interno. Cada entrada de escopo preserva o contexto exterior e cada saída o restaura; não há propagação residual entre irmãos. Se um bloco superior possui supressão explícita, a saída de um bloco interno que reativou um atributo restaura essa supressão. Esta regra vale em qualquer profundidade, para sequências, paralelismo e invocações S.

Exemplo: `I(suave,intenso) X(sereno,alegre) ix1 (4c4 ix2 (4d4 ix0 (4e4 4f4) 4g4) 4a4)`, com referência temporal válida. Os pares de índices efetivos são (1,1), (2,2), (0,0), (0,0), (2,2), (1,1). Zero representa ausência explícita, não um item da lista.

## Metadados externos à gramática musical

Instrumento, clave, afinação instrumental, corda, casa e digitação são informações opcionais que não integram a gramática musical normativa desta revisão. Nenhum novo símbolo é reservado. O mecanismo de associação a documentos, estruturas e eventos permanece em estudo. A resolução da expressão não depende desses metadados. Ver a [especificação](especificacao-v0.1.md#independência-dos-metadados-instrumentais-e-de-apresentação).

## Extensão de modificadores e listas

O escopo geral e t0 são definidos na [especificação](especificacao-v0.1.md#modelo-geral-dos-modificadores--esclarecimento-autoral-de-18122026). t0 é seletor de supressão da família, não referência à lista T. Índices positivos e letras convencionadas de t são reconhecidos separadamente; sequência máxima de dígitos é um índice. I/X terão tabelas convencionadas futuras, sem novos tokens aprovados agora. A gramática integrada de seletores mistos e relações que cruzem supressão permanece aberta. Não confundir pendência de execução com ausência de escopo.

## Extensão de transição (esboço em consolidação)

A decisão autoral reserva chaves para transição, não para sucessão. A produção abaixo é candidata e não integra ainda a gramática executável:

```ebnf
transicao = "{", lista, "}" ;
slide_transicao = "tS", transicao ;
```

A integração deve permitir `slide_transicao` como expressão e preservar a herança de blocos internos, os limites de listas S e o balanceamento de chaves em contexto musical. A forma isolada de transição, aplicações técnicas gerais, parâmetros e semântica temporal permanecem em consolidação. Ver [transições](transicoes.md). Não tratar chaves como alias de parênteses.
