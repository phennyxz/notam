# Teoria da Dualidade Temporal da NOTAM

Rascunho conceitual v0.1 — 17/12/2026

## 1. Fundamentação
A Notação Ordenada de Tons por Álgebra Musical concilia duas perspectivas de autoria: multiplicação de uma unidade temporal, adequada à representação computacional discreta, e subdivisão de uma referência, familiar à escrita musical. Nenhuma exige superioridade sobre a outra. A liberdade de autoria não deve depender da antecipação da resolução final.

## Referências, razão e domínios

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

## Escopo temporal e herança

Os sinais + e - são seletores absolutos, não inversores relativos. O escopo explícito mais próximo prevalece; fechar o bloco restaura o domínio exterior. Um sinal em evento vale para ele; um sinal em temporizador de bloco seleciona o domínio do bloco e fornece a magnitude herdável. Magnitude e domínio são resolvidos independentemente: o temporizador local substitui a magnitude herdada; sem sinal local, herda-se o domínio vigente, inclusive quando o temporizador vem de ancestral com sinal. A magnitude é distribuída antes da resolução física. Sinais de domínio temporal não afetam oitavas, índices ou repetições. O sinal posterior de oitava é independente.

Com BPM120 R1, 4(c -(d e) f)4 tem durações 4U+, U-/4, U-/4, 4U+ (total 8,5 U+). Com qualquer cabeçalho que resolva B, -(4(c d e)4), -4(c d e)4 e (-4c4 -4d4 -4e4) são equivalentes. Predefinições S são estruturas simbólicas: temporizadores sem sinal são resolvidos no domínio da invocação; sinais explícitos internos prevalecem nos seus escopos. Não há inversão relativa automática nem sintaxe *-1.

## Normalização temporal e métrica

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

## Tonalidade, compasso e figura da pulsação

A declaração compacta K6c8 reúne modo maior (K), numerador 6, tônica c (Dó) e denominador 8. k6c8 indica modo menor. A tônica usa o alfabeto cromático sensível à caixa; K4F4 indica Fá sustenido maior em 4/4. A tonalidade é contexto harmônico, não proibição de cromatismos. K/k não é um evento nem altera alturas ou durações. A forma conjunta está consolidada; declarações parciais e mudanças locais permanecem em estudo.

A razão pode receber figura de pulsação como prefixo opcional: 4R12 indica semínima e razão positiva 12; 4.R-12 indica semínima pontuada e razão negativa de magnitude 12. O ponto após a figura é musical, não separador. A figura simples de denominador f vale 1/f de uma semibreve; com um ponto vale 3/(2f). O prefixo não altera |R|=UPM/BPM, a seleção de domínio ou a resolução dos temporizadores. R sem prefixo continua válido e não determina por si uma figura musical.

Para compasso N/d e figura de pulsação de valor v em semibreves, o número de pulsações por compasso é h=(N/d)/v. Sua duração nominal é h×60/BPM segundos; quando UPM e BPM coexistem, o comprimento na grade multiplicativa é h×|R|. Esses valores podem ser racionais; alinhamento inteiro e fechamento de ciclos são validações distintas. A indicação de figura não determina sozinha acentuação nem agrupamentos irregulares. Sem figura explícita, a duração do compasso não é obrigatoriamente inferida; convenções métricas implícitas ainda precisam de formalização.

Exemplo: BPM48 4.R3 K6c8 determina pulsação de semínima pontuada (3/8), duas pulsações por compasso, UPM=144, unidade=5/12 s, seis unidades por compasso e 2,5 s por compasso. BPM120 4R12 K6c8 determina pulsação de semínima, três pulsações por compasso, 36 unidades e 1,5 s por compasso; isso não equivale ao agrupamento composto usual do 6/8. Preservar a figura de pulsação e K/k ao normalizar, quando declarados, alterando apenas a razão e os temporizadores necessários. Clave e instrumentação não recebem novos identificadores nesta revisão.

## Estados de representação
Autoral: temporizadores inteiros sinalizados, escopos, heranças e referências.
Resolvida: relações temporais racionais exatas.
Normalizada: grade comum e temporizadores inteiros positivos.
São estados de uma mesma expressão, não linguagens distintas. A normalização não exige substituir a escrita original.

## Limites e princípios
A magnitude n do temporizador pertence aos inteiros estritamente positivos, sem teto normativo. Para referências físicas positivas e finitas, cada evento com temporizador finito tem duração nominal racional, positiva e finita. No domínio multiplicativo não há duração máxima universal; no divisivo não há menor duração positiva universal. Nem duração zero nem infinita são admitidas. A duração de uma pausa não determina o encerramento da composição; a estrutura musical determina sua continuidade. A duração nominal de um evento tonal não depende de sua perceptibilidade, sustentação instrumental ou realização acústica. Limites de representação, memória, expansão ou reprodução de uma implementação devem ser declarados e diagnosticados, sem arredondamento, truncamento ou substituição silenciosa da fonte ou de sua semântica.

Para B e P fixos, positivos e finitos, D(+n) tende ao infinito e D(-n) tende a zero quando n cresce sem limite, sem atingir esses extremos para qualquer n finito válido.
A discretização diz respeito ao tempo nominal; rubato, vibrato, glissando, ataques, caudas e interpretação acústica podem exigir referências próprias e comportamento contínuo. Não se presume equivalência acústica ou artística pela mera equivalência temporal.
Determinação, positividade, dualidade, reciprocidade, herança, composição, normalização, liberdade autoral e independência constituem os fundamentos desta proposta. A complexidade matemática não deve ser obrigatoriamente transferida ao músico.
A teoria não depende de plataformas, instrumentos ou implementações. A razão sinalizada e a precedência temporal estão consolidadas conceitualmente; gramática completa, limites computacionais e implementação permanecem em desenvolvimento.

## Independência da forma lexical

A escrita compacta, expandida ou com delimitadores auxiliares não modifica as relações desta teoria. A normalização lexical e sintática precede a resolução temporal e não modifica a álgebra. Ver as formas equivalentes na [especificação](especificacao-v0.1.md#63-cabeçalho-compacto-e-flexibilidade-lexical).

## Independência posicional das referências globais

BPM, UPM e R podem ocorrer antes, depois ou entre expressões completas no nível externo. As referências físicas são resolvidas após a coleta global e a validação de consistência; sua posição textual não altera as durações. A ordem dos eventos e a precedência dos seletores locais continuam significativas. Declarações globais conflitantes não representam mudanças de andamento. Ver a [especificação](especificacao-v0.1.md#64-independência-posicional-declarativa).

## Independência entre seletores temporais e I/X

O zero reservado nos seletores i0, x0 e ix0 representa ausência explícita de atributo interpretativo, não duração zero. A aglutinação e a seleção implícita de I/X não interferem nos domínios temporais nem nas frequências. A supressão de intenção ou expressão não modifica a duração nominal nem a MDUM. Ver a especificação de seletores I/X.
