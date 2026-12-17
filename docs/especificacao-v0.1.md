# NOTAM v0.1 — especificação preliminar

Data: 16/12/2026. Português brasileiro. Pronúncia: notami.
Notação Ordenada de Tons por Álgebra Musical. Musical qualifica a álgebra e a finalidade da linguagem. A NOTAM existe por seus próprios fundamentos e em favor da música. Seu propósito é estabelecer uma ligação lógica entre a música e a programação musical, permitindo representar, organizar, transformar, validar e interpretar expressões musicais independentemente de plataformas, produtos e implementações.

## 1. Núcleo
A notação é sensível a maiúsculas e minúsculas. O alfabeto cromático, em ordem ascendente, é cCdDefFgGaAb: Dó, Dó sustenido/Ré bemol, Ré, Ré sustenido/Mi bemol, Mi, Fá, Fá sustenido/Sol bemol, Sol, Sol sustenido/Lá bemol, Lá, Lá sustenido/Si bemol, Si. A distinção enarmônica para edição de partituras fica em aberto.
p representa pausa, sem altura.

Um evento contém temporizador frontal em relação à referência do domínio, um ou mais grupos de tons e respectivas oitavas posteriores. 1e4 é Mi na quarta oitava com duração de uma unidade da referência do domínio. 5p é cinco unidades temporais de silêncio no domínio multiplicativo. Não se emprega posicionamento absoluto @ no núcleo sequencial. A posição resulta da composição.
Os temporizadores escritos são inteiros não nulos. O domínio selecionado determina multiplicação da unidade UPM ou divisão da pulsação BPM; as durações nominais resolvidas são positivas. Salvo indicação contrária, os exemplos desta especificação usam explicitamente ou por contexto demonstrativo o domínio multiplicativo; as regras de seleção estão na seção 6.1.

## 2. Acordes
A justaposição tonal é simultaneidade elementar: 1ceg4 é um acorde de uma unidade. Cada oitava encerra o grupo tonal anterior: 1ceg3ce4 é o Dó maior aberto do violão em afinação padrão (C3 E3 G3 C4 E4). A duração frontal vale para todos os grupos. A ordem textual não altera o conjunto de alturas simultâneas; a organização do acorde decorre das alturas efetivas. A multiplicidade de vozes, duplicações e atributos individuais permanecem abertas.

## 3. Blocos e árvores
Espaço separa eventos/expressões. Parênteses agrupam sucessivamente: (1c4 1e4) dura 2 unidades. Colchetes agrupam em paralelo: [2c3 (1e4 1g4)] dura 2 unidades. Filhos podem ser eventos ou blocos. Acordes elementares não exigem colchetes. Blocos paralelos têm origem temporal comum; sua duração nominal é o máximo das durações dos ramos. O comportamento acústico após o término nominal não integra esse cálculo.

## 4. Herança
Magnitude do temporizador antes e oitava depois do bloco fornecem atributos aos descendentes que não os explicitam. 1(c d e)4 equivale a 1c4 1d4 1e4; 2(ceg)4 equivale a 2ceg4. 1(c d 2e f5)4 equivale a 1c4 1d4 2e4 1f5. O valor explícito prevalece; na herança aninhada, o ancestral mais próximo prevalece. Magnitude e domínio são herdados independentemente, conforme a seção 6.1. Pausas ignoram oitava. Sem atributos suficientes, um evento tonal não pode ser resolvido.

## 5. Repetição
O operador provisório ^N concatena N execuções da expressão precedente. 1ceg4^4 dura 4 unidades e difere de 4ceg4, que é sustentado. (1c4 2e4)^3 dura 9 unidades. N é inteiro positivo na proposta inicial. Repetição não se confunde com duração frontal; * não recebe função normativa.

## 6. Álgebra temporal
D(evento)=duração frontal resolvida; D(pausa)=duração frontal resolvida; D(sequência)=soma dos filhos; D(paralelo)=máximo dos filhos; D(B^N)=N vezes D(B). A conversão física usa a referência correspondente ao domínio efetivo. Afinação, mudanças de andamento e fechamento de compassos ainda exigem regras. Igualdade temporal não implica igualdade musical.

## 6.1 Dualidade temporal

### Referências, razão e domínios

BPM (B) é a frequência das pulsações por minuto, independentemente da métrica; UPM (P) é a frequência das unidades de referência por minuto. São grandezas positivas racionais exatas. Definem-se U+=60/P e U-=60/B, em segundos, quando a frequência correspondente estiver disponível.

R é a razão temporal sinalizada, não nula. Sua magnitude r=|R|=P/B relaciona as referências; seu sinal seleciona o domínio global. P=B×r e B=P/r. R não é um andamento nem uma duração. A magnitude pode ser racional positiva; uma razão inteira indica alinhamento de cada pulsação à grade multiplicativa. Uma grade que não alinhe a pulsação é permitida; o alinhamento métrico é uma etapa adicional quando necessário.

| Declarações | Resolução |
|---|---|
| BPM:120; | domínio −, B=120; P e magnitude de R não determinados |
| UPM:480; | domínio +, P=480; B e magnitude de R não determinados |
| BPM:120; R:12; | domínio +, P=1440 |
| BPM:120; R:-12; | domínio −, P=1440 |
| UPM:480; R:4; | domínio +, B=120 |
| UPM:480; R:-4; | domínio −, B=120 |
| BPM:120; UPM:480; R:-4; | domínio −, consistente |
| BPM:120; UPM:480; | magnitude 4 dedutível; sinal indeterminado |

Se apenas uma frequência é declarada e R é omitido, o domínio global decorre da natureza da frequência (BPM: negativo; UPM: positivo). Isso não implica |R|=1 nem inventa a outra frequência. Se ambas são declaradas sem R, a magnitude é dedutível, mas não o domínio global: todos os eventos devem ter domínio explícito ou herdado de bloco explícito; caso contrário há ambiguidade. R sozinho não estabelece duração física. Declarações redundantes devem satisfazer a relação exatamente. Um evento que use domínio sem frequência disponível é irresolúvel: declarar a frequência faltante ou R. Não derivar retroativamente a referência autoral a partir da normalização. UTR é o conceito de duração da referência de um domínio; MDUM é a unidade comum da representação normalizada. Não são cabeçalhos normativos nesta revisão. R substitui as propostas anteriores de DIV e T.

Para magnitude inteira n>0, D(+n)=n U+=60n/P; D(-n)=U-/n=60/(Bn). Zero é inválido. O sinal seleciona o espectro de autoria, não o sentido do tempo. D(+n)D(-n)=U+ U-=3600/(PB); a reciprocidade das razões normalizadas por suas respectivas referências é 1. Quando r=1, recupera-se a teoria de referência única. Em geral +1 e -1 não têm a mesma duração; D(+r)=D(-1) quando r é inteiro. A conversão de divisor d em multiplicador m na mesma grade é m=r/d; se não inteiro, refinar a grade. A conversão inversa de um multiplicador para divisor elementar só é possível se r/m for inteiro positivo. Uma nota de razão 3/2 da pulsação pode ser escrita como +3 com P=2B; isso não exige novos fundamentos.

### Escopo temporal e herança

Os sinais + e - são seletores absolutos, não inversores relativos. O escopo explícito mais próximo prevalece; fechar o bloco restaura o domínio exterior. Um sinal em evento vale para ele; um sinal em temporizador de bloco seleciona o domínio do bloco e fornece a magnitude herdável. Magnitude e domínio são resolvidos independentemente: o temporizador local substitui a magnitude herdada; sem sinal local, herda-se o domínio vigente, inclusive quando o temporizador vem de ancestral com sinal. A magnitude é distribuída antes da resolução física. Sinais não afetam oitavas, índices ou repetições.

Com BPM:120; R:1;, 4(c -(d e) f)4 tem durações 4U+, U-/4, U-/4, 4U+ (total 8,5 U+). Com qualquer cabeçalho que resolva B, -(4(c d e)4), -4(c d e)4 e (-4c4 -4d4 -4e4) são equivalentes. Predefinições S são estruturas simbólicas: temporizadores sem sinal são resolvidos no domínio da invocação; sinais explícitos internos prevalecem nos seus escopos. Não há inversão relativa automática nem sintaxe *-1.

### Normalização temporal e métrica

Após heranças e resolução racional exata, a duração de uma sequência é a soma, a de um paralelo é o máximo e a repetição por N multiplica a duração por N. Posições são racionais não negativas; eventos têm duração positiva. Para um conjunto finito não vazio de valores temporais positivos a preservar, escreva-os em segundos como frações reduzidas p_i/q_i. Tome L=MMC(q_i), a_i=p_i×L/q_i, G=MDC(a_i). A maior unidade comum exata é MDUM=G/L segundos; a frequência normalizada é P_N=60/MDUM. Zeros não afetam o MDC. Preserve posições, durações, ataques e atributos relevantes; não confunda repetição com sustentação. Uma grade mais fina também é válida.

O BPM pode ser preservado como informação métrica sem exigir alinhamento inteiro. Quando se exige alinhamento da pulsação, inclua 60/B no conjunto de valores antes de determinar a MDUM, ou refine a grade preliminar: se P_N/B=a/b em termos reduzidos, P'_N=b×P_N; para frequências inteiras equivale a MMC(P_N,B). A magnitude de R normalizado é P'_N/B (ou P_N/B quando não se exige alinhamento); o sinal é positivo. Se não existe BPM, não se inventa R. A normalização não altera o andamento nem as durações autorais. A magnitude pode ser deduzida na normalização de uma obra escrita só com BPM, sem retroagir sobre a fonte.

Exemplo:
```text
BPM:120;
R:1;

-(4c4 3d4 2e4) +(2f4)
```
Durações 1/8, 1/6, 1/4 e 1 segundo; L=24, G=1; MDUM=1/24 s. P_N=120×12=1440.
```text
BPM:120;
R:12;

3c4 4d4 6e4 24f4
```
Total 37/24 s. Uma composição BPM:120; com 4c4 4d4 2e4 1f4 equivale a UPM:480; R:4; com 1c4 1d4 2e4 4f4 (1 s). A fonte autoral permanece preservada. Limites numéricos e crescimento do MMC exigem política explícita; nunca arredondar silenciosamente.

## 7. Predefinições
Declarações precedem a execução. Dois-pontos introduzem valores, vírgula separa itens no nível superior e ponto e vírgula termina a declaração. Identificadores de declaração são distintos do alfabeto tonal por contexto.
```text
BPM:120;
R:4;
I:ataque,intenso;
X:alegre,eufórico;
S:4(gfa)4,4(ae)4;

i2 x1 4e4 s1 s2 8f4 8g4
```
I/i define/invoca intenção; X/x define/invoca expressão; S/s define/invoca expressões musicais reutilizáveis. Índices iniciam em 1. As referências temporais devem determinar inequivocamente a base conforme a seção 6.1. i2 e x1 são modificadores de estruturas musicais tonais, sem duração própria; s1 insere expressão com duração resolvida no contexto da invocação. O exemplo dura 28 unidades. Intenções e expressões exigem objeto tonal de aplicação, diretamente ou por bloco/referência. Um bloco constituído apenas por modificadores é inválido. A forma exata de vinculação, persistência e restauração de i/x ainda está em revisão.
S pode representar acordes, sequências, paralelismo e repetições; suas magnitudes não sinalizadas são interpretadas no domínio da invocação, preservando sinais internos explícitos; s1^2 repete a expressão referenciada. Como política preliminar, referências internas a S apontam somente a itens anteriormente declarados; ciclos e índices inexistentes são rejeitados. Não há execução arbitrária de código.

## 8. Modificadores
Não há catálogo normativo de efeitos. r e v foram exemplos experimentais, não palavras reservadas. M/m é uma proposta de família indexada para efeitos parametrizados com identificadores semânticos padronizados, ainda não aprovada. Escopo, ordenação, caudas acústicas e parâmetros permanecem abertos. Preservar letras disponíveis e preferir famílias extensíveis a alocações individuais.

## 9. Conformidade
O núcleo estrutural deve ter interpretação inequívoca, duração verificável e referências resolvíveis. Intenção e expressão não garantem síntese idêntica em motores diferentes. Implementadores devem declarar capacidades e não silenciar incompatibilidades. Os casos publicados são especificações de teste, não testes já executados.
