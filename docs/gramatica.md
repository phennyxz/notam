# Gramática preliminar (não normativa)

Esboço EBNF para orientar o futuro analisador; não é uma gramática completa ou executável. Espaços separam filhos; não separam grupos tonais de um mesmo evento. A análise léxica precisa preservar capitalização e distinguir cabeçalho do corpo.

```ebnf
tom = "c" | "C" | "d" | "D" | "e" | "f" | "F" | "g" | "G" | "a" | "A" | "b" ;
digito = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" ;
inteiro = digito, { digito } ;
duracao = inteiro ;
oitava = inteiro ;
grupo = tom, { tom }, [ oitava ] ;
evento = [ duracao ], ( "p" | grupo, { grupo } ) ;
sequencial = "(", lista, ")" ;
paralelo = "[", lista, "]" ;
bloco = [ duracao ], ( sequencial | paralelo ), [ oitava ] ;
referencia = "s", inteiro ;
selecao = ("i" | "x"), inteiro ;
expressao = ( evento | bloco | referencia ), [ "^", inteiro ] ;
lista = (expressao | selecao), { espaco, (expressao | selecao) } ;
```

Restrições semânticas: duração inteira positiva, sem frações ou decimais; índices e repetições positivos; resolver herança antes de calcular duração. Agrupar tons contíguos maximamente até a oitava ou fim do evento; a produção grupo isoladamente admite partições equivalentes, que o lexer deve eliminar. Rejeitar valores ausentes sem herança. Oitavas negativas, limites numéricos, separadores precisos (incluindo quebras de linha), escopo de seleções, gramática de cabeçalho e modificadores ainda não estão fechados. Seleções i/x locais em paralelo exigem definição adicional. Não usar esta gramática como promessa de compatibilidade futura.

## Cabeçalho temporal (proposta)
UPM e MDUM podem declarar diretamente a base; BPM e DIV permitem derivá-la. Valores de frequência e duração física são positivos e podem ser racionais exatos; DIV é inteiro positivo. Validar suficiência e consistência pelas relações da especificação antes da execução física. A gramática do cabeçalho ainda não está fechada.
