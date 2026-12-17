# Colisões t/T — proposta normativa pendente de aprovação

A análise é do perfil proposto, não uma prova de que toda a gramática preliminar vigente seja completa ou inequívoca. O parser precisa preservar os limites de descritores I/X, de listas abertas e de expressões antes de reconhecer tokens; não se deve procurar `t` por substituição textual global.

| Fronteira | Exemplo mínimo | Resultado proposto / risco |
|---|---|---|
| Tons | `ts(4c4)` versus `1s4` | `ts` só inicia prefixo técnico onde uma expressão pode começar; `s` fora dele é referência, não tom. `c/C` continuam alfabeto tonal. |
| Pausa | `ts(4p)` | Sintaticamente formado, mas inválido: objeto sem tom. `ts(4c4 4p)` mantém pausa sem técnica. |
| Duração/oitava | `ts(4c4)` versus `t1(4c4)` | Dígitos após t são índice T; dígitos no bloco seguem regras temporais/oitava. `t14c4` é inválido pela ausência do delimitador. |
| S/s | `ts(4c4)` versus `tS(4c4 4d4)` e `s1` | `s` após t é staccato; `S` maiúsculo é slide no prefixo; S global e s referência só se reconhecem em suas posições. |
| Código composto | `tsv(4c4)` | segmentação única como s+v, não nome `sv`; códigos têm um caractere. `tsvv` contém duplicata v, semanticamente redundante. |
| t repetido | `tt(4c4)` | primeiro t é introdutor, segundo é tremolo; `ttt(4c4)` é duplicação de tremolo, não t aninhado. |
| Caixa | `tv(4c4)` versus `tV(4c4)` | v é vibrato; V não é código deste perfil. `tS` e `ts` são distintos. |
| Índices e letras | `t1v(4c4)` | Rejeitado, não há segmentação numérica/convencionada aglutinada. `t1(tv(4c4))` tem dois nós hierárquicos. |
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
2. Se `t1v(4c4)` permitisse concatenação sem regra, poderia significar item 1 + vibrato ou uma referência com sufixo. É rejeitado, não uma ambiguidade aceita.
3. Se `ts{4c4}` fosse tratado implicitamente como sequência ou paralelo, a mesma fonte ganharia semântica nova de delimitador sem decisão normativa. A proposta o rejeita; não afirma que a gramática vigente já define chaves.
4. `T: vibrato,staccato;` tem lista distinta de `T: vibrato(rate=5Hz,depth=20ct),staccato;`: contagem de vírgulas precisa considerar profundidade. `T: vibrato(rate=5Hz,depth=20ct;` deve produzir erro de fechamento, não reinterpretar o restante.

A compatibilidade léxica é condicionada ao fechamento da gramática de descritores livres: um texto dentro de I/X/S não se converte em prefixo técnico. Aplicações reais devem rejeitar ambiguidades detectadas e preservar texto, em vez de escolher uma interpretação silenciosamente. Não há prova automatizada de linguagem completa nesta etapa.
