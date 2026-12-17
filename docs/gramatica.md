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
frequencia = ( "BPM" | "UPM" ), ":", racional, ";" ;
razao = "R", ":", [ sinal ], racional, ";" ;
```

Valores físicos e magnitude de R positivos, denominador não nulo, aritmética racional exata. R seleciona domínio e relaciona UPM/BPM. BPM isolado implica negativo, UPM isolado positivo, ambos sem R não determinam domínio global. R sozinho não basta. Cada evento deve resolver sua referência; rejeitar inconsistências. Cabeçalhos completos e espaços ainda exigem formalização.

## Domínio e herança

Sinal em evento ou bloco seleciona domínio absoluto. Um temporizador sinalizado de bloco fornece magnitude e domínio, mas descendentes podem selecionar outro domínio sem substituir a magnitude. Escopo explícito mais próximo prevalece; restaurar ao sair. -4(c d e)4, -(4(c d e)4) e (-4c4 -4d4 -4e4) são equivalentes. Referências S são resolvidas no contexto de invocação, preservando sinais internos. A resolução antecede a álgebra composicional. Ver [Teoria da Dualidade Temporal](dualidade-temporal.md).
