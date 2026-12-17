# Gramática preliminar (não normativa)

Esboço EBNF para orientar o futuro analisador; não é uma gramática completa ou executável. Espaços separam filhos; não separam grupos tonais de um mesmo evento. A análise léxica precisa preservar capitalização e distinguir cabeçalho do corpo.

```ebnf
tom = "c" | "C" | "d" | "D" | "e" | "f" | "F" | "g" | "G" | "a" | "A" | "b" ;
digito = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" ;
inteiro = digito, { digito } ;
sinal = "+" | "-" ;
duracao = [ sinal ], inteiro ;
oitava = inteiro ;
grupo = tom, { tom }, [ oitava ] ;
evento = [ duracao ], ( "p" | grupo, { grupo } ) ;
sequencial = "(", lista, ")" ;
paralelo = "[", lista, "]" ;
bloco = [ duracao ], ( sequencial | paralelo ), [ oitava ] ;
dominio_local = sinal, ( sequencial | paralelo ) ;
referencia = "s", inteiro ;
modificador = ("i" | "x"), inteiro ;
expressao = { modificador, espaco }, ( evento | bloco | referencia | dominio_local ), [ "^", inteiro ] ;
lista = expressao, { espaco, expressao } ;
```

Restrições semânticas: temporizador inteiro não nulo, sem frações ou decimais na escrita; duração resolvida racional positiva; índices e repetições positivos; resolver herança antes de calcular duração. Agrupar tons contíguos maximamente até a oitava ou fim do evento; a produção grupo isoladamente admite partições equivalentes, que o lexer deve eliminar. Rejeitar valores ausentes sem herança. Oitavas negativas, limites numéricos, separadores precisos (incluindo quebras de linha), escopo de modificadores, gramática de cabeçalho e modificadores ainda não estão fechados. Modificadores i/x exigem objeto tonal (evento, bloco ou referência que contenha tons); blocos exclusivamente de modificadores e modificadores sem objeto são inválidos. Persistência e distribuição de i/x ainda exigem definição adicional. Não usar esta gramática como promessa de compatibilidade futura.

## Cabeçalho temporal

```ebnf
racional = inteiro, [ ( "." | "/" ), inteiro ] ;
frequencia = ( "BPM" | "UPM" ), racional ;
figura = inteiro, [ "." ] ;
razao = [ figura ], "R", [ sinal ], racional ;
ton_metrica = ( "K" | "k" ), inteiro, tom, inteiro ;
declaracao_fixa = frequencia | razao | ton_metrica ;
```

Valores físicos e magnitude de R positivos, denominador não nulo, aritmética racional exata. R seleciona domínio e relaciona UPM/BPM. BPM isolado implica negativo, UPM isolado positivo, ambos sem R não determinam domínio global. R sem frequência não basta. Cada evento deve resolver sua referência; rejeitar inconsistências. Complementos fixos são contíguos, sem dois-pontos ou ponto e vírgula. Espaço ou quebra de linha separa declarações completas. A figura opcional antes de R é denominador rítmico positivo (figuras binárias usuais); um ponto multiplica seu valor por 3/2. K/k seleciona modo maior/menor; numerador e denominador positivos (denominador métrico binário na convenção inicial). A tônica é um único tom. K/k não muda o alfabeto tonal nem o cálculo físico. Exemplo: BPM48 4.R3 K6c8.

## Domínio e herança

Sinal em evento ou bloco seleciona domínio absoluto. Um temporizador sinalizado de bloco fornece magnitude e domínio, mas descendentes podem selecionar outro domínio sem substituir a magnitude. Escopo explícito mais próximo prevalece; restaurar ao sair. -4(c d e)4, -(4(c d e)4) e (-4c4 -4d4 -4e4) são equivalentes. Referências S são resolvidas no contexto de invocação, preservando sinais internos. A resolução antecede a álgebra composicional. Ver [Teoria da Dualidade Temporal](dualidade-temporal.md).

## Cabeçalho compacto

Identificadores com complemento de estrutura conhecida formam unidades lexicais por justaposição: BPM48, UPM480, R3, 4.R3, K6c8. Dois-pontos e ponto e vírgula não integram a nova sintaxe. Espaços ou quebras de linha separam declarações completas; BPM48 4.R3 K6c8 pode ocupar uma linha. Não confundir o ponto de uma figura pontuada com pontuação delimitadora, nem a barra de uma razão racional com separador de declarações. A capitalização é significativa. O cabeçalho precede o corpo musical.

Para listas de predefinições, mantém-se a vírgula entre itens no nível superior e usa-se provisoriamente um espaço após I, X ou S para distinguir o identificador do conteúdo. A convenção de trabalho é iniciar cada declaração de lista em linha própria, permitindo continuação após vírgula ou dentro de agrupamentos balanceados; uma linha em branco separa cabeçalho e corpo nos exemplos completos. A sintaxe de textos livres, delimitação definitiva de listas e escapes ainda exige formalização. Não presumir que a remoção de separadores seja segura em toda declaração futura.
