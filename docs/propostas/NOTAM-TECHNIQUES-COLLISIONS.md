# Colisões t/T — proposta normativa pendente de aprovação

Esta revisão substitui a rejeição de mistura da proposta `e7c8600`; o histórico permanece naquele commit. A análise é do perfil proposto, não uma prova de que toda a gramática preliminar vigente seja completa ou inequívoca. O parser precisa preservar os limites de descritores I/X, de listas abertas e de expressões antes de reconhecer tokens; não se deve procurar `t` por substituição textual global.

| Fronteira | Exemplo mínimo | Resultado proposto / risco |
|---|---|---|
| Tons | `ts(4c4)` versus `1s4` | `ts` só inicia prefixo técnico onde uma expressão pode começar; `s` fora dele é referência, não tom. `c/C` continuam alfabeto tonal. |
| Pausa | `ts(4p)` | Sintaticamente formado, mas inválido: objeto sem tom. `ts(4c4 4p)` mantém pausa sem técnica. |
| Duração/oitava | `ts(4c4)` versus `t1(4c4)` | Dígitos após t são índice T; dígitos no bloco seguem regras temporais/oitava. `t14c4` é inválido pela ausência do delimitador. |
| S/s | `ts(4c4)` versus `tS(4c4 4d4)` e `s1` | `s` após t é staccato; `S` maiúsculo é slide no prefixo; S global e s referência só se reconhecem em suas posições. |
| Código composto | `tsv(4c4)` | segmentação única como s+v, não nome `sv`; códigos têm um caractere. `tsvv` contém duplicata v, semanticamente redundante. |
| t repetido | `tt(4c4)` | primeiro t é introdutor, segundo é tremolo; `ttt(4c4)` é duplicação de tremolo, não t aninhado. |
| Caixa | `tv(4c4)` versus `tV(4c4)` | v é vibrato; V não é código deste perfil. `tS` e `ts` são distintos. |
| Índices e letras | `t1v(4c4)`, `tv1(4c4)`, `t12v(4c4)`, `t1s2(4c4)` | Proposta: [1,v], [v,1], [12,v], [1,s,2]; sequências de dígitos são máximas. A árvore de `t1(tv(4c4))` é aninhada. |
| I/X | `i1 ts(4c4)` e `X(vibrato) x1 4c4` | I/X continuam descritores por objeto; texto X igual a um nome não invoca t. Um identificador I/X adjacente a t exige fronteira sintática do modificador. |
| T anterior | `T: vibrato;` versus antigo `T` temporal | A proposta histórica de T temporal foi substituída por R. A extensão não reinterpreta documentos válidos v0.1; fontes de versões antigas experimentais devem ser identificadas por versão, nunca convertidas silenciosamente. |
| Declarativo | `T: vibrato; t1(4c4)` | `T:` exige fim `;`. Sem terminador, erro; não consumir expressão seguinte como lista. I/X/S mantêm suas regras. |
| Repetição | `ts(4c4)^2` versus `ts(4c4^2)` | Sintaxes distintas, repetição do nó ou do filho; não apagar a árvore. |
| Parâmetros e bloco | `T: vibrato(rate=5Hz,depth=20ct);` | Parênteses de parâmetro só após nome em T, não expressão musical. Vírgulas internas não separam itens externos. |
| Separadores e espaços | `ts(4c4)` versus `t s(4c4)` | Sem espaço entre t, seletor e delimitador. Não normalizar espaços antes de distinguir contextos. |
| Colchetes | `ts[4c4 4e4]` | Bloco musical paralelo; não lista de parâmetros nem notação de duração. |
| Chaves | `ts{4c4}` | Não há semântica v0.1 para `{}`; proposta não inventa significado: inválido neste perfil, reservado para revisão. |

## Contraexemplos de projetos alternativos

1. Se códigos convencionados pudessem ter comprimento arbitrário e tanto `s` como `sv` fossem registrados, `tsv(4c4)` teria segmentações `[s,v]` e `[sv]`. O perfil evita isso por átomos de um caractere; não prova compatibilidade com um catálogo futuro de códigos longos.
2. Sem maximalidade explícita, `t12(4c4)` teria leituras como item 12 ou itens 1 e 2. Pela revisão, é somente item 12; se o índice 12 não existir, há erro de referência, sem recuo para 1 e 2. `t1s2` separa [1,s,2] porque a letra delimita as sequências numéricas.
3. Se `ts{4c4}` fosse tratado implicitamente como sequência ou paralelo, a mesma fonte ganharia semântica nova de delimitador sem decisão normativa. A proposta o rejeita; não afirma que a gramática vigente já define chaves.
4. `T: vibrato,staccato;` tem lista distinta de `T: vibrato(rate=5Hz,depth=20ct),staccato;`: contagem de vírgulas precisa considerar profundidade. `T: vibrato(rate=5Hz,depth=20ct;` deve produzir erro de fechamento, não reinterpretar o restante.

A compatibilidade léxica é condicionada ao fechamento da gramática de descritores livres: um texto dentro de I/X/S não se converte em prefixo técnico. Aplicações reais devem rejeitar ambiguidades detectadas e preservar texto, em vez de escolher uma interpretação silenciosamente. Não há prova automatizada de linguagem completa nesta etapa.

## Alvos mistos e identidade

`tSv(4c4 4d4)` segmenta [S,v]; C e D recebem v e a relação C→D recebe S. `tvsS(4c4 4d4)` segmenta [v,s,S]; as folhas recebem v e s, a relação recebe S. Não há duas ASTs concorrentes para o mesmo prefixo sob os átomos definidos, mas a ordem sonora continua não especificada. Um instrumento incapaz de slide ou um motor incapaz de vibrato não converte sintaxe válida em erro sintático. Em `tS(4c4)`, a insuficiência de alvos é erro semântico do primeiro perfil.

`t01(4c4)` não é índice 0 seguido de 1, nem índice 1 com zero ignorado: rejeita-se o bloco numérico inteiro. `t12v(4c4)` não é `t1(2v...)`; não há fronteira musical até o delimitador. `T: ext.luthier.pizzicato; t1(4c4)` é sintaticamente identificável; um registro ausente torna sua semântica não resolvida, não equivale ao token `p` de pausa. Nomes qualificados coexistem com X e I porque são lidos apenas dentro de T.
