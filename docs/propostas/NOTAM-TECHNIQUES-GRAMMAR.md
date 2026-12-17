# Gramática candidata t/T — proposta normativa pendente de aprovação

Este documento estende o esboço não normativo de [gramatica.md](../gramatica.md); não substitui a especificação v0.1. A gramática abaixo descreve somente a extensão; `primario_base`, `lista_base`, `espaco` e regras de repetição, herança e declaração externa remetem ao documento vigente. É preciso integrar e validar uma gramática completa antes de implementação. Espaço e separação são contextuais, não um pré-processamento global de caracteres.

```ebnf
atomo_tecnica = "s" | "v" | "t" | "S" ;
indice_positivo = digito_nao_zero, { digito } ;
seletor_tecnica = indice_positivo | atomo_tecnica, { atomo_tecnica } ;
objeto_tecnica = "(", lista_estendida, ")" | "[", lista_estendida, "]" ;
aplicacao_tecnica = "t", seletor_tecnica, objeto_tecnica ;
expressao_estendida = { modificador_ix, espaco },
                      ( aplicacao_tecnica | primario_base ), [ "^", indice_positivo ] ;
lista_estendida = expressao_estendida, { espaco, expressao_estendida } ;
identidade = "staccato" | "vibrato" | "tremolo" | "slide" ;
numero = inteiro, [ "/", inteiro ] ;
parametro = "rate", "=", numero, "Hz" | "depth", "=", numero, "ct" ;
parametros = "(", parametro, { ",", parametro }, ")" ;
item_tecnica = identidade, [ parametros ] ;
declaracao_T = "T", ":", item_tecnica, { ",", item_tecnica }, ";" ;
```

Espaço opcional é permitido após `:`, entre itens e ao redor de vírgulas de T, e após `=`; não é permitido dentro de identidade, número/unidade, seletor `t` ou entre o seletor e o delimitador do objeto. Espaço é obrigatório entre filhos de listas musicais, conforme v0.1. Ponto e vírgula de T é obrigatório, inclusive no fim da linha; lista T não pode ser vazia. T é declaração externa, não parte de `lista_estendida`; declarações em blocos são rejeitadas. `^N` aplica-se à expressão imediatamente anterior: o de dentro do delimitador pertence ao filho e o de fora ao nó de aplicação. Na integração, `primario_base` é a produção-base de evento, bloco, referência S ou domínio local sem modificadores I/X nem repetição; o sufixo é consumido exatamente uma vez pela produção estendida. Números sem denominador são inteiros; a gramática admite zero sintaticamente e a semântica aplica as restrições de domínio. `digito_nao_zero` é `1`–`9`; sem sinal e sem zeros à esquerda em índices.

## Restrições semânticas

1. Após coletar T, cada índice deve existir; índices são positivos e não há `t0`, `t` implícito, `t1v` nem união entre índice e letras.
2. As quatro identidades são nomes exatos, sensíveis a caixa; `rate` e `depth` pertencem apenas a vibrato. `rate>0`, `depth>=0`, denominador>0; unidades exatas `Hz` e `ct`. Parâmetros duplicados são erros. `staccato(rate=5Hz)` é sintaticamente analisável mas semanticamente inválido.
3. `T` repetida exige igualdade semântica ordenada; itens podem repetir uma identidade, com índices independentes. Declarações não implicam aplicação. Itens não referenciam T; ciclos não são criáveis neste perfil.
4. `s/v/t` distribuem qualificações por eventos tonais; `S` requer sequência monofônica de ao menos duas notas sem pausa/paralelo. `s/v/t` e `S` no mesmo prefixo são inválidos por tipos de alvo distintos. Aninhamento preserva nós; repetição interna/externa obedece à AST.
5. O mesmo átomo repetido no mesmo prefixo é redundância idempotente; texto preservado. Identidades distintas são conjunto simultâneo, não ordem de processamento. Parâmetros conflitantes em mesmo alvo não são substituídos; combinações sem regra são diagnosticadas como não resolvidas.
6. A proposta não define `{}` como bloco musical nem como sintaxe de parâmetros; `ts{4c4}` é inválido neste perfil e chaves ficam disponíveis para futura discussão. `ts()` e `ts(4p)` falham por falta de objeto tonal. Regras de I/X e temporal permanecem intactas.
7. Em `tsv(4e4)`, reconhecimento máximo lê `s`,`v`; ao atingir `(` termina o seletor. Em `tS[4c4 4d4]`, a sintaxe é válida mas o alvo de slide é semanticamente inválido. Composição tem limite lexical inequívoco porque todos os códigos possuem comprimento um; qualquer futuro código multicaractere exigirá revisão antes de ser adotado.

## Integração com S e I/X

Na gramática integrada, cada item da lista declarada S passa a aceitar `expressao_estendida`, em substituição à produção correspondente da base, preservando a regra vigente de que cada item é uma expressão completa e de que declaração global não ocorre dentro dele. Assim `S(ts(4c4)) s1` forma uma referência a uma estrutura que contém aplicação técnica. Coletam-se I/X/S/T no nível externo antes de resolver referências; a validação de dependências de S continua acíclica. O conjunto simultâneo `tsv` não é equivalente, em árvore, a `ts(tv(...))`; os descritores efetivos podem coincidir sem afirmar equivalência hierárquica ou sonora.
