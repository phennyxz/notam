# Gramática candidata t/T — proposta normativa pendente de aprovação

**Revisão de `e7c8600`.** As correspondências convencionadas, `tN`, aglutinação e aninhamento foram aprovados apenas para prosseguir a revisão; esta gramática integrada ainda aguarda aprovação e não modifica v0.1. A gramática de base continua preliminar. `primario_base`, I/X, domínio, oitava, S e separação remetem à base; na integração, o primário não deve consumir modificadores ou repetição duas vezes.

```ebnf
letra_convencional = "s" | "v" | "t" | "S" ;
digito = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" ;
digito_nao_zero = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" ;
indice_positivo = digito_nao_zero, { digito } ;
atomo_seletor = letra_convencional | indice_positivo ;
seletor_tecnica = atomo_seletor, { atomo_seletor } ;
objeto_tecnica = "(", lista_estendida, ")" | "[", lista_estendida, "]" | "{", lista_estendida, "}" ;
aplicacao_tecnica = "t", seletor_tecnica, objeto_tecnica ;
expressao_estendida = { modificador_ix, espaco },
                      ( aplicacao_tecnica | primario_base ), [ "^", indice_positivo ] ;
lista_estendida = expressao_estendida, { espaco, expressao_estendida } ;
letra_minuscula = "a" | "b" | "c" | "d" | "e" | "f" | "g" | "h" | "i" | "j" | "k" | "l" | "m" | "n" | "o" | "p" | "q" | "r" | "s" | "t" | "u" | "v" | "w" | "x" | "y" | "z" ;
segmento = letra_minuscula, { letra_minuscula | digito | "_" } ;
identidade = segmento, { ".", segmento } ;
numero = [ "+" | "-" ], digito, { digito }, [ "/", digito, { digito } ] ;
unidade = letra_minuscula | "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L" | "M" | "N" | "O" | "P" | "Q" | "R" | "S" | "T" | "U" | "V" | "W" | "X" | "Y" | "Z" ;
sufixo_unidade = unidade, { unidade } ;
parametro = segmento, "=", numero, [ sufixo_unidade ] ;
parametros = "(", parametro, { ",", parametro }, ")" ;
item_tecnica = identidade, [ parametros ] ;
declaracao_T = "T", ":", item_tecnica, { ",", item_tecnica }, ";" ;
```

**Regra lexical indispensável:** ao reconhecer o seletor depois de `t`, consumir cada sequência máxima contígua de dígitos como um átomo único; a EBNF isoladamente permite partições indevidas e não representa a regra de maximalidade. Assim `t12` é índice 12, não `[1,2]`. Um átomo de índice começa em 1–9; sequência numérica iniciada em 0 é rejeitada inteira (`t0`, `t01`, `tv01`), sem separar ou descartar zeros. Letras são átomos de um caractere, sensíveis à caixa. `t1v`=[1,v], `tv1`=[v,1], `t12v`=[12,v] e `t1s2`=[1,s,2]. Essa regra substitui a rejeição de mistura em `e7c8600`; é candidata, não aprovação normativa integral.

Espaço opcional após `:`, entre itens e ao redor das vírgulas de T, ou após `=`; não dentro de identidade, número/unidade ou seletor, nem entre seletor e delimitador. O bloco musical exige separação entre filhos. T exige `:` e `;` e lista não vazia. A declaração T ocorre apenas no nível externo; pode aparecer antes ou depois da chamada. `^N` liga-se à expressão anterior; repetição interna e externa são nós distintos. `{}` é a estrutura relacional de transição aprovada em `7bc54ff`; sua realização temporal geral permanece em estudo. Os exemplos usam identidades simples ou qualificadas `ext.organizacao.tecnica`; o significado e a autoridade do namespace dependem de registro versionado ainda sujeito a aprovação.

## Resolução e classificação

1. Tokenizar primeiro, construir aplicação e filhos e coletar T global antes da resolução; índice inexistente ou zero é erro, mesmo que outras letras sejam válidas. O maior trecho numérico determina um só índice antes de consultar T; não reinterpretar `12` como 1+2 quando T tiver apenas dois itens.
2. Para cada elemento do seletor, resolver a identidade e aplicar sua regra própria ao mesmo objeto: códigos `s/v/t` qualificam folhas tonais; `S` relaciona eventos sequenciais elegíveis. Referências em T usam a regra da identidade resolvida. Alvos distintos no mesmo prefixo não são inválidos por esse único motivo; repetição, sequência e paralelo preservam a AST.
3. Após expansão de S e repetição, o perfil experimental de slide em chaves aceita ao menos dois estados consecutivos monofônicos, sem pausa ou bifurcação; `tS(...)` não é automaticamente equivalente. Em perfil futuro que defina correspondência, acorde, vozes e entrada/saída podem ser tratados sem alterar essa análise. `tS[4c4 4d4]` é sintaticamente reconhecido; sem regra relacional aprovada para colchetes, sua relação fica não determinada e não deve ser inferida.
4. Átomos semanticamente idênticos e com parâmetros iguais no mesmo prefixo são redundantes; preservar fonte. Identidades com parâmetros incompatíveis no mesmo alvo têm conflito explícito; dois nós aninhados permanecem distintos. Permutações de seletores equivalem como conjunto declarativo somente quando mapeiam os mesmos descritores e alvos; não se fixa ordem de execução.
5. Nomes de parâmetros são sintaticamente extensíveis; esquema de uma identidade conhecida define unidades, obrigatoriedade e domínio. Para vibrato proposto: `rate > 0` em `Hz`; `depth >= 0` em `ct`; duplicatas e denominador zero são erros. Um parâmetro ausente permanece ausente. Nenhum esquema para bend ou curva foi aprovado.
6. Nomes de identidade ou versões de esquema indisponíveis, com parâmetros sintaticamente válidos, são preservados como opacos e não resolvidos. Parâmetro não permitido por esquema completo e conhecido é erro semântico. Não são considerados musicalmente válidos nem inválidos apenas porque falta o perfil; não se executam nem se descartam silenciosamente. Não são admitidos código executável, referências recursivas em T ou interpretações por linguagem de programação.
7. `t0` não é supressão; zero é erro de índice nesta proposta. A necessidade de uma exclusão localizada está em análise e ainda não tem sintaxe. O escopo de I/X e a temporalidade continuam independentes. A compatibilidade instrumental e a capacidade do sintetizador são analisadas após a sintaxe e a semântica, sem reescrever a partitura.

Na integração, cada item S aceita `expressao_estendida`; não se permite declaração global dentro dele. Um `t1(tv(...))` é árvore aninhada, enquanto `t1v(...)` é um nó composto: mesmo que seus alvos efetivos coincidam, não são estruturalmente idênticos. Uma prova completa de univocidade da linguagem continua pendente.
