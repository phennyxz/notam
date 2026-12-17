# Corpus de exemplos t/T — proposta normativa pendente de aprovação

Todos os exemplos são candidatos, não executados por um interpretador t/T. Salvo indicação, cada código é precedido por `BPM120 R4`; assim cada temporizador 4 vale 1/2 segundo. Eventos usam `nota@início/duração` em segundos racionais; `CEG` é acorde simultâneo, `{s,v,t}` são qualificações candidatas e `{S}` é relação. As representações gráficas são expectativas de adaptadores e não garantem glifos normativos. Em casos inválidos, “nenhum” significa que a composição inteira é rejeitada, não que trechos parciais sejam executados. Os campos “instrumento” descrevem compatibilidade de execução, não impõem instrumento ao token.

### EX-01 · Individual

- **Código:** `BPM120 R4 ts(4c4)`
- **Interpretação:** staccato em Dó.
- **Escopo:** bloco e C.
- **Eventos esperados:** C@0/1/2{s}.
- **Representação esperada:** ponto em C.
- **Instrumento / execução:** nenhuma.

### EX-02 · Individual

- **Código:** `BPM120 R4 tv(4e4)`
- **Interpretação:** vibrato em Mi.
- **Escopo:** bloco e E.
- **Eventos esperados:** E@0/1/2{v}.
- **Representação esperada:** texto/símbolo vibrato sobre E.
- **Instrumento / execução:** capacidade de modulação necessária.

### EX-03 · Individual

- **Código:** `BPM120 R4 tt(4g4)`
- **Interpretação:** tremolo em Sol.
- **Escopo:** bloco e G.
- **Eventos esperados:** G@0/1/2{t}.
- **Representação esperada:** indicação de tremolo em G.
- **Instrumento / execução:** subtipo e execução não determinados.

### EX-04 · Caixa

- **Código:** `BPM120 R4 tS(4c4 4d4)`
- **Interpretação:** slide de Dó a Ré.
- **Escopo:** sequência completa.
- **Eventos esperados:** C@0/1/2; D@1/2/1/2; relação C→D{S}.
- **Representação esperada:** linha entre C e D.
- **Instrumento / execução:** motor deve suportar transição.

### EX-05 · Acorde

- **Código:** `BPM120 R4 ts(4ceg4)`
- **Interpretação:** staccato de acorde.
- **Escopo:** evento acorde.
- **Eventos esperados:** CEG@0/1/2{s}.
- **Representação esperada:** pontos no acorde.
- **Instrumento / execução:** realização depende do instrumento.

### EX-06 · Acorde

- **Código:** `BPM120 R4 tv(4ceg4)`
- **Interpretação:** vibrato no acorde.
- **Escopo:** evento acorde.
- **Eventos esperados:** CEG@0/1/2{v}.
- **Representação esperada:** vibrato no acorde.
- **Instrumento / execução:** capacidade polifônica não presumida.

### EX-07 · Sequência

- **Código:** `BPM120 R4 ts(4c4 4d4)`
- **Interpretação:** staccato distribuído.
- **Escopo:** dois eventos filhos.
- **Eventos esperados:** C@0/1/2{s}; D@1/2/1/2{s}.
- **Representação esperada:** pontos em C e D.
- **Instrumento / execução:** nenhuma.

### EX-08 · Pausa

- **Código:** `BPM120 R4 tv(4c4 4p 4d4)`
- **Interpretação:** vibrato com silêncio mantido.
- **Escopo:** bloco, notas.
- **Eventos esperados:** C@0/1/2{v}; pausa@1/2/1/2; D@1/1/2{v}.
- **Representação esperada:** vibrato nas notas, pausa normal.
- **Instrumento / execução:** nenhuma.

### EX-09 · Paralelo

- **Código:** `BPM120 R4 ts[4c4 4e4]`
- **Interpretação:** staccato em dois ramos.
- **Escopo:** paralelo e folhas.
- **Eventos esperados:** C@0/1/2{s}; E@0/1/2{s}.
- **Representação esperada:** pontos nos dois ramos.
- **Instrumento / execução:** nenhuma.

### EX-10 · Paralelo

- **Código:** `BPM120 R4 tv[4c4 (4e4 4f4)]`
- **Interpretação:** vibrato em ramos desiguais.
- **Escopo:** paralelo e folhas.
- **Eventos esperados:** C@0/1/2{v}; E@0/1/2{v}; F@1/2/1/2{v}.
- **Representação esperada:** marcas em cada ramo.
- **Instrumento / execução:** nenhuma.

### EX-11 · Simultânea

- **Código:** `BPM120 R4 tsv(4e4)`
- **Interpretação:** staccato e vibrato simultâneos.
- **Escopo:** mesmo evento.
- **Eventos esperados:** E@0/1/2{s,v}.
- **Representação esperada:** ponto e vibrato sobre E.
- **Instrumento / execução:** realização conjunta depende do executor.

### EX-12 · Simultânea

- **Código:** `BPM120 R4 tvs(4e4)`
- **Interpretação:** mesmo conjunto em ordem textual inversa.
- **Escopo:** mesmo evento.
- **Eventos esperados:** E@0/1/2{s,v}.
- **Representação esperada:** ponto e vibrato sobre E.
- **Instrumento / execução:** sem precedência acústica inferida.

### EX-13 · Simultânea

- **Código:** `BPM120 R4 ttv(4e4)`
- **Interpretação:** tremolo e vibrato simultâneos.
- **Escopo:** mesmo evento.
- **Eventos esperados:** E@0/1/2{t,v}.
- **Representação esperada:** tremolo e vibrato.
- **Instrumento / execução:** compatibilidade de motor a verificar.

### EX-14 · Redundância

- **Código:** `BPM120 R4 tss(4c4)`
- **Interpretação:** staccato redundante idempotente.
- **Escopo:** mesmo evento.
- **Eventos esperados:** C@0/1/2{s}; fonte ss preservada.
- **Representação esperada:** um ponto e fonte preservada.
- **Instrumento / execução:** nenhuma.

### EX-15 · Aninhamento

- **Código:** `BPM120 R4 ts(4c4 tv(4d4))`
- **Interpretação:** s externo e v interno.
- **Escopo:** D contém dois nós.
- **Eventos esperados:** C@0/1/2{s}; D@1/2/1/2{s,v}.
- **Representação esperada:** pontos; vibrato só em D.
- **Instrumento / execução:** nenhuma.

### EX-16 · Aninhamento

- **Código:** `BPM120 R4 tv(ts(4c4))`
- **Interpretação:** dois nós aninhados.
- **Escopo:** v envolve s.
- **Eventos esperados:** C@0/1/2{s,v}; nós v(s(C)).
- **Representação esperada:** vibrato e ponto com hierarquia.
- **Instrumento / execução:** nenhuma.

### EX-17 · Aninhamento

- **Código:** `BPM120 R4 ts(ts(4c4))`
- **Interpretação:** dois nós iguais preservados.
- **Escopo:** dois escopos.
- **Eventos esperados:** C@0/1/2{s}; dois nós s.
- **Representação esperada:** ponto; árvore conserva dois nós.
- **Instrumento / execução:** não duplicar automaticamente realização.

### EX-18 · Relação

- **Código:** `BPM120 R4 tS(4c4 4d4 4e4)`
- **Interpretação:** slide com dois pares.
- **Escopo:** sequência inteira.
- **Eventos esperados:** C@0/1/2; D@1/2/1/2; E@1/1/2; C→D, D→E.
- **Representação esperada:** linhas C–D e D–E.
- **Instrumento / execução:** execução por instrumento.

### EX-19 · Relação

- **Código:** `BPM120 R4 tv(tS(4c4 4d4))`
- **Interpretação:** vibrato externo e slide interno.
- **Escopo:** v nas folhas, S na sequência.
- **Eventos esperados:** C@0/1/2{v}; D@1/2/1/2{v}; C→D{S}.
- **Representação esperada:** vibrato e linha C–D.
- **Instrumento / execução:** compatibilidade acústica ainda não resolvida.

### EX-20 · Repetição

- **Código:** `BPM120 R4 ts(4c4)^2`
- **Interpretação:** repete aplicação completa.
- **Escopo:** dois nós executados.
- **Eventos esperados:** C@0/1/2{s}; C@1/2/1/2{s}.
- **Representação esperada:** dois pontos; repetição externa preservada.
- **Instrumento / execução:** nenhuma.

### EX-21 · Repetição

- **Código:** `BPM120 R4 ts(4c4^2)`
- **Interpretação:** repete evento dentro da aplicação.
- **Escopo:** um nó sobre repetição.
- **Eventos esperados:** C@0/1/2{s}; C@1/2/1/2{s}.
- **Representação esperada:** dois pontos; repetição interna preservada.
- **Instrumento / execução:** nenhuma.

### EX-22 · Repetição

- **Código:** `BPM120 R4 tS((4c4 4d4)^2)`
- **Interpretação:** slide sobre quatro eventos expandidos.
- **Escopo:** sequência repetida como unidade.
- **Eventos esperados:** C@0/1/2; D@1/2/1/2; C@1/1/2; D@3/2/1/2; C→D→C→D.
- **Representação esperada:** três linhas entre vizinhos.
- **Instrumento / execução:** compatibilidade da mudança de direção.

### EX-23 · Referência

- **Código:** `BPM120 R4 S(4c4) ts(s1)`
- **Interpretação:** staccato no resultado de S.
- **Escopo:** nó de chamada e nota.
- **Eventos esperados:** C@0/1/2{s}.
- **Representação esperada:** ponto em C; chamada preservada.
- **Instrumento / execução:** nenhuma.

### EX-24 · Referência

- **Código:** `BPM120 R4 S(ts(4c4)) s1^2`
- **Interpretação:** referência com técnica repetida.
- **Escopo:** nó interno de S em cada chamada.
- **Eventos esperados:** C@0/1/2{s}; C@1/2/1/2{s}.
- **Representação esperada:** dois pontos; referência preservada.
- **Instrumento / execução:** nenhuma.

### EX-25 · Referência

- **Código:** `BPM120 R4 S(4(c d)4) tS(s1)`
- **Interpretação:** slide entre notas de S.
- **Escopo:** sequência expandida.
- **Eventos esperados:** C@0/1/2; D@1/2/1/2; C→D.
- **Representação esperada:** linha C–D.
- **Instrumento / execução:** motor com transição.

### EX-26 · Declaração

- **Código:** `BPM120 R4 T: staccato,vibrato; t1(4c4)`
- **Interpretação:** item 1 é staccato.
- **Escopo:** objeto da referência.
- **Eventos esperados:** C@0/1/2{s}.
- **Representação esperada:** ponto com referência de origem.
- **Instrumento / execução:** nenhuma.

### EX-27 · Declaração

- **Código:** `BPM120 R4 t1(4(e d)4) T: staccato;`
- **Interpretação:** referência antes da definição.
- **Escopo:** sequência herdada.
- **Eventos esperados:** E@0/1/2{s}; D@1/2/1/2{s}.
- **Representação esperada:** pontos em E e D.
- **Instrumento / execução:** nenhuma.

### EX-28 · Declaração

- **Código:** `BPM120 R4 T: staccato,vibrato; t2(4c4)`
- **Interpretação:** item 2 é vibrato.
- **Escopo:** objeto da referência.
- **Eventos esperados:** C@0/1/2{v}.
- **Representação esperada:** vibrato com índice preservado.
- **Instrumento / execução:** capacidade de motor.

### EX-29 · Parâmetros

- **Código:** `BPM120 R4 T: vibrato(rate=5Hz,depth=20ct); t1(4c4)`
- **Interpretação:** vibrato com taxa e amplitude.
- **Escopo:** um evento.
- **Eventos esperados:** C@0/1/2{v,rate=5Hz,depth=20ct}.
- **Representação esperada:** texto vibrato com parâmetros opcionais.
- **Instrumento / execução:** executor pode não ter controle equivalente.

### EX-30 · Parâmetros

- **Código:** `BPM120 R4 t1(4e4) T: vibrato(rate=11/2Hz);`
- **Interpretação:** vibrato com taxa racional.
- **Escopo:** um evento.
- **Eventos esperados:** E@0/1/2{v,rate=11/2Hz,depth ausente}.
- **Representação esperada:** vibrato; taxa disponível em detalhes.
- **Instrumento / execução:** executor sem taxa indicada deve avisar.

### EX-31 · Parâmetros

- **Código:** `BPM120 R4 T: vibrato(depth=0ct); t1(4e4)`
- **Interpretação:** profundidade zero explícita.
- **Escopo:** um evento.
- **Eventos esperados:** E@0/1/2{v,depth=0ct,rate ausente}.
- **Representação esperada:** texto vibrato preservado.
- **Instrumento / execução:** zero explícito não é ausência.

### EX-32 · Separação X

- **Código:** `BPM120 R4 X(vibrato) x1 4e4`
- **Interpretação:** descritor autoral sem técnica.
- **Escopo:** evento.
- **Eventos esperados:** E@0/1/2{X=vibrato; técnicas vazias}.
- **Representação esperada:** Expressão: vibrato; Code sem t.
- **Instrumento / execução:** nenhuma.

### EX-33 · Separação I/X

- **Código:** `BPM120 R4 I(suave) X(sereno) ix1 tv(4e4)`
- **Interpretação:** I e X independentes de técnica.
- **Escopo:** evento.
- **Eventos esperados:** E@0/1/2{I=suave,X=sereno,v}.
- **Representação esperada:** linhas Intenção e Expressão, vibrato em Code.
- **Instrumento / execução:** executor pode não suportar vibrato.

### EX-34 · Instrumento

- **Código:** `BPM120 R4 tS(4c4 4d4)`
- **Interpretação:** relação válida independentemente de metadados.
- **Escopo:** sequência.
- **Eventos esperados:** C@0/1/2; D@1/2/1/2; C→D.
- **Representação esperada:** linha relacional.
- **Instrumento / execução:** piano acústico pode não realizar transição contínua; diagnóstico, não invalidação.

### EX-35 · Instrumento

- **Código:** `BPM120 R4 tv(4e4)`
- **Interpretação:** vibrato representável sem instrumento associado.
- **Escopo:** evento.
- **Eventos esperados:** E@0/1/2{v}.
- **Representação esperada:** indicação vibrato.
- **Instrumento / execução:** compatibilidade instrumental não determinada.

### EX-36 · Inválido

- **Código:** `BPM120 R4 t0(4c4)`
- **Interpretação:** zero não é índice T.
- **Escopo:** sem nó resolvido.
- **Eventos esperados:** nenhum: erro semântico de índice.
- **Representação esperada:** erro em Code.
- **Instrumento / execução:** não aplicável.

### EX-37 · Inválido

- **Código:** `BPM120 R4 t2(4c4) T: vibrato;`
- **Interpretação:** referência inexistente.
- **Escopo:** sem nó resolvido.
- **Eventos esperados:** nenhum: índice fora de T.
- **Representação esperada:** erro em Code.
- **Instrumento / execução:** não aplicável.

### EX-38 · Inválido

- **Código:** `BPM120 R4 ts()`
- **Interpretação:** bloco vazio.
- **Escopo:** sem nó resolvido.
- **Eventos esperados:** nenhum: erro sintático.
- **Representação esperada:** delimitador marcado.
- **Instrumento / execução:** não aplicável.

### EX-39 · Inválido

- **Código:** `BPM120 R4 ts(4p)`
- **Interpretação:** nenhum objeto tonal.
- **Escopo:** bloco de pausa.
- **Eventos esperados:** nenhum: erro semântico.
- **Representação esperada:** bloco marcado.
- **Instrumento / execução:** não aplicável.

### EX-40 · Inválido

- **Código:** `BPM120 R4 tS(4c4)`
- **Interpretação:** slide precisa de dois eventos.
- **Escopo:** sequência unitária.
- **Eventos esperados:** nenhum: erro de aridade.
- **Representação esperada:** erro no escopo.
- **Instrumento / execução:** não aplicável.

### EX-41 · Inválido

- **Código:** `BPM120 R4 tS[4c4 4d4]`
- **Interpretação:** paralelo não é relação sequencial.
- **Escopo:** bloco paralelo.
- **Eventos esperados:** nenhum: erro de tipo de alvo.
- **Representação esperada:** erro sobre colchetes.
- **Instrumento / execução:** não aplicável.

### EX-42 · Inválido

- **Código:** `BPM120 R4 tS(4c4 4p 4d4)`
- **Interpretação:** pausa quebra relação contínua proposta.
- **Escopo:** sequência com pausa.
- **Eventos esperados:** nenhum: erro de alvo.
- **Representação esperada:** erro na pausa.
- **Instrumento / execução:** não aplicável.

### EX-43 · Inválido

- **Código:** `BPM120 R4 tS(4ceg4 4d4)`
- **Interpretação:** acorde não é alvo monofônico.
- **Escopo:** sequência.
- **Eventos esperados:** nenhum: erro de alvo.
- **Representação esperada:** acorde marcado.
- **Instrumento / execução:** não aplicável.

### EX-44 · Inválido

- **Código:** `BPM120 R4 t1v(4c4) T: vibrato;`
- **Interpretação:** índice e código não se aglutinam.
- **Escopo:** prefixo.
- **Eventos esperados:** nenhum: erro sintático.
- **Representação esperada:** prefixo marcado.
- **Instrumento / execução:** não aplicável.

### EX-45 · Inválido

- **Código:** `BPM120 R4 T: vibrato(rate=0Hz); t1(4c4)`
- **Interpretação:** taxa deve ser positiva.
- **Escopo:** declaração.
- **Eventos esperados:** nenhum: erro de parâmetro.
- **Representação esperada:** parâmetro marcado.
- **Instrumento / execução:** não aplicável.

### EX-46 · Inválido

- **Código:** `BPM120 R4 T: vibrato(rate=5Hz,rate=6Hz); t1(4c4)`
- **Interpretação:** chave repetida.
- **Escopo:** declaração.
- **Eventos esperados:** nenhum: erro semântico.
- **Representação esperada:** chaves marcadas.
- **Instrumento / execução:** não aplicável.

### EX-47 · Inválido

- **Código:** `BPM120 R4 T: vibrato(depth=1/0ct); t1(4c4)`
- **Interpretação:** denominador zero.
- **Escopo:** declaração.
- **Eventos esperados:** nenhum: erro semântico.
- **Representação esperada:** valor marcado.
- **Instrumento / execução:** não aplicável.

### EX-48 · Inválido

- **Código:** `BPM120 R4 tSv(4c4 4d4)`
- **Interpretação:** tipos de alvo distintos no mesmo prefixo.
- **Escopo:** prefixo.
- **Eventos esperados:** nenhum: erro de combinação.
- **Representação esperada:** prefixo marcado.
- **Instrumento / execução:** não aplicável.

### EX-49 · Fronteira

- **Código:** `BPM120 R4 ts{4c4}`
- **Interpretação:** chaves sem papel definido no perfil.
- **Escopo:** delimitador.
- **Eventos esperados:** nenhum: erro sintático.
- **Representação esperada:** chave marcada.
- **Instrumento / execução:** não aplicável.

### EX-50 · Fronteira

- **Código:** `BPM120 R4 tsv(4c4)`
- **Interpretação:** seria ambíguo se sv também fosse código multicaractere.
- **Escopo:** prefixo.
- **Eventos esperados:** C@0/1/2{s,v} no perfil; segmentação única.
- **Representação esperada:** ponto e vibrato.
- **Instrumento / execução:** nenhuma.

### EX-51 · Fronteira

- **Código:** `BPM120 R4 tt(4c4)`
- **Interpretação:** introdução t seguida do código t.
- **Escopo:** prefixo.
- **Eventos esperados:** C@0/1/2{t}.
- **Representação esperada:** tremolo.
- **Instrumento / execução:** subtipo não determinado.

### EX-52 · Fronteira

- **Código:** `BPM120 R4 tV(4c4)`
- **Interpretação:** caixa V não registrada.
- **Escopo:** prefixo.
- **Eventos esperados:** nenhum: erro lexical.
- **Representação esperada:** V marcado.
- **Instrumento / execução:** não aplicável.

### EX-53 · Inválido

- **Código:** `BPM120 R4 T: vibrato; T: staccato; t1(4c4)`
- **Interpretação:** T repetidas conflitantes.
- **Escopo:** declarações globais.
- **Eventos esperados:** nenhum: erro de conflito.
- **Representação esperada:** declarações marcadas.
- **Instrumento / execução:** não aplicável.

### EX-54 · Inválido

- **Código:** `BPM120 R4 T: vibrato(rate=5); t1(4c4)`
- **Interpretação:** unidade ausente.
- **Escopo:** parâmetro.
- **Eventos esperados:** nenhum: erro sintático.
- **Representação esperada:** valor marcado.
- **Instrumento / execução:** não aplicável.

### EX-55 · Técnica instrumental fora do perfil

- **Código:** `BPM120 R4 T: hammer_on; t1(4c4 4d4)`
- **Interpretação:** tentativa de declarar hammer-on, gesto cuja relação entre eventos depende do mecanismo instrumental.
- **Escopo:** sequência proposta C–D.
- **Eventos esperados:** nenhum no perfil inicial; `hammer_on` não é identidade registrada. Uma futura extensão precisaria definir alvo, ataque e compatibilidade.
- **Representação esperada:** diagnóstico em Code, preservando a fonte; não inventar ligação musical.
- **Instrumento / execução:** possível em instrumentos de cordas adequados; compatibilidade depende da técnica e do instrumento.

### EX-56 · Técnica vocal fora do perfil

- **Código:** `BPM120 R4 T: falsete; t1(4e4)`
- **Interpretação:** tentativa de especificar mecanismo de voz.
- **Escopo:** E4.
- **Eventos esperados:** nenhum no perfil inicial; identidade não registrada, sem rejeitar o conceito musical.
- **Representação esperada:** diagnóstico com a fonte preservada em Code.
- **Instrumento / execução:** mecanismo vocal; não há implementação ou sintaxe normativa aprovada.

### EX-57 · Tensões entre realização e validade

- **Código:** `BPM120 R4 ts(tt(4c4))`
- **Interpretação:** staccato externo e tremolo interno, hierarquicamente distintos.
- **Escopo:** mesmo evento, dois nós aninhados.
- **Eventos esperados:** C@0/1/2{s,t}, com árvore s(t(C)); a compatibilidade de realização não está determinada.
- **Representação esperada:** ambas as indicações em Code/partitura com escopos preservados; diagnóstico de realização não resolvida quando necessário.
- **Instrumento / execução:** depende do subtipo de tremolo e do executor; a ausência de suporte não invalida sintaticamente a obra.
