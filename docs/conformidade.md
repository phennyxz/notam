# Casos de conformidade propostos

Não executados: ainda não existe interpretador de referência. Durações em unidades da referência multiplicativa, com domínio multiplicativo nos exemplos iniciais, salvo indicação contrária.

| Entrada | Resultado esperado |
|---|---|
| `1e4` | E4, 1 |
| `5p` | silêncio, 5 |
| `1ceg4` | C4 E4 G4 simultâneos, 1 |
| `1ceg3ce4` | C3 E3 G3 C4 E4 simultâneos, 1 |
| `1(c d e)4` | três eventos, 3 |
| `2(ceg)4` | acorde, 2 |
| `1(c d 2e f5)4` | C4 D4 E4 F5, 5 |
| `1(c p e)4` | C4 pausa E4, 3 |
| `[4c3 1(c d e f)4]` | paralelo, 4 |
| `[2c3 1eg4]` | paralelo de durações distintas, 2 |
| `(1c4 2e4)^3` | nove unidades |
| `1c4^4` | quatro ataques, 4 |
| `4c4` | um evento sustentado, 4 |
| `4(c d e)4` | 12 unidades; uma pulsação quando R12 |

Exemplo de referência (28 unidades; 3,5 segundos a 120 BPM e R4):
```text
BPM120
R4
I ataque,intenso
X alegre,eufórico
S 4(gfa)4,4(ae)4

i2 x1 (4e4 s1 s2 8f4 8g4)
```

Casos negativos propostos: 1/3e4 e 0.5e4 (temporizadores escritos não inteiros), 0e4 (duração zero), e4 fora de herança (duração ausente), 1e fora de herança (oitava ausente), 1p4 (oitava em pausa explícita), s0 ou referência inexistente, S com referência circular, bloco não fechado, repetição negativa. As regras definitivas de diagnóstico e limites de expansão serão elaboradas antes da implementação.

## Referências e razão

| Cabeçalho | Resultado esperado |
|---|---|
| `BPM120` | negativo, pulsação 1/2 s, UPM não definida |
| `UPM480` | positivo, unidade 1/8 s, BPM não definido |
| `BPM120 R12` | positivo, UPM=1440 |
| `BPM120 R-12` | negativo, UPM=1440 |
| `UPM480 R4` | positivo, BPM=120 |
| `UPM480 R-4` | negativo, BPM=120 |
| `BPM120 UPM480 R-4` | consistente |
| `BPM120 UPM480` | razão de magnitude 4, domínio global indeterminado |
| `BPM120 UPM480 R2` | inconsistente |
| `R4` | referência física insuficiente |
| `BPM120 R3/2` | positivo, UPM=180 |
| `R0`, `UPM0` | inválidos |

## Dualidade e escopo

Com BPM120 R1:

| Expressão | Duração nominal |
|---|---|
| `+4c4` | 2 s |
| `-4c4` | 1/8 s |
| `-1c4` e `+1c4` | 1/2 s cada |
| `-2c4 -2d4` | 1/2 s |
| `-3(c d e)4` | 1/2 s (três eventos) |
| `-(4c4 2d4 1e4)` | 7/8 s |
| `+(4c4 2d4 1e4)` | 7/2 s |
| `[-4c4 +2e4]` | 1 s |
| `(-3c4)^3` | 1/2 s (três ataques) |
| `-0c4`, `+0c4` | inválidos |
| `4(c -(d e) f)4` | 17/4 s, herança da magnitude |
| `-4(c d e)4`, `-(4(c d e)4)`, `(-4c4 -4d4 -4e4)` | 3/8 s cada |
| `-(-4c4)` | 1/8 s, seleção absoluta |
| `(i1 x2)` | inválido, modificadores sem objeto |

Com BPM120 R1 e declaração `S 4(c d e)4` em linha própria, `s1 -(s1)` dura 6 s + 3/8 s. Com BPM120 R4, +4c4 e -1c4 duram 1/2 s, mas +1c4 dura 1/8 s. BPM120 com +2c4 é irresolúvel sem UPM ou R. UPM480 com -2c4 é irresolúvel sem BPM ou R. BPM120 UPM480 com 4c4 é ambíguo, com +4c4 é resolúvel.

## Normalização

BPM120 R1 com `-(4c4 3d4 2e4) +(2f4)` normaliza para `3c4 4d4 6e4 24f4` sob BPM120 R12 (UPM=1440), total 37/24 s.
BPM120 com `4c4 4d4 2e4 1f4` equivale a UPM480 R4 com `1c4 1d4 2e4 4f4`, total 1 s.
BPM120 com `2c4 3d4 4e4 8f4` normaliza para UPM2880 R24 com `12c4 8d4 6e4 3f4`, total 29/48 s.
Nota sustentada de 3/2 pulsação: BPM120 R2 com `3c4`, 3/4 s e um ataque.
Grade preliminar P_N=180, B=120: alinhamento métrico refina P_N para 360, R=3. Sem exigência métrica, R=3/2 permanece válido. Verificar posições, alturas, ataques e atributos, não apenas duração total. Nenhum caso foi executado por interpretador.

## Cabeçalho compacto e métrica

| Entrada | Resultado esperado |
|---|---|
| `BPM48 4.R3 K6c8` | UPM144; domínio +; Dó maior; 6/8; 2 pulsações, 6 unidades e 5/2 s por compasso |
| `BPM120 4R12 K6c8` | UPM1440; domínio +; 3 pulsações, 36 unidades e 3/2 s por compasso |
| `BPM120 4.R-12 k6c8` | UPM1440; domínio −; Dó menor; 2 pulsações, 24 unidades e 1 s por compasso |
| `UPM480 R4 K4F4` | BPM120; Fá sustenido maior; 4/4; figura da pulsação não determinada |
| `BPM120 K4c4` | domínio −; figura e duração do compasso não determinadas sem convenção adicional |
| `BPM0`, `R0`, `0R3`, `K0c8`, `K6c0` | inválidos |
| `BPM:48;` | equivalente a BPM48 |

A figura de pulsação não altera a resolução física de eventos: com BPM48 4.R3, 1c4 dura 5/12 s e -1c4 dura 5/4 s. Com BPM48 4.R-3, 1c4 dura 5/4 s. A métrica não implica automaticamente acentos, limites de compassos ou validação de anacruse. Preservar K/k e figura ao normalizar. O exemplo de cabeçalho não valida por si uma transcrição musical completa.

## Flexibilidade lexical e escrita linear

Exemplos equivalentes:
```text
BPM120 4R4 K4c4 I(suave,intenso) X(alegre,sereno) S(4(c d e)4,2(g f e)4) i1 x2 (s1 s2)
```
```text
BPM120; 4R4; K4c4; I suave, intenso; X alegre, sereno; S 4(c d e)4, 2(g f e)4; i1 x2 (s1 s2)
```
```text
BPM120 4R4 K4c4 I: suave, intenso; X: alegre, sereno; S: 4(c d e)4, 2(g f e)4; i1 x2 (s1 s2)
```
As três entradas devem gerar a mesma estrutura semântica: BPM120, razão +4, semínima, Dó maior, 4/4, dois descritores I, dois X, dois S e corpo com s1 seguido de s2. Duração nominal de 18 unidades (9/4 s). Comparar árvores após normalização lexical, não apenas duração. Testar também BPM120, BPM:120, BPM120; e BPM:120; como equivalentes; lista aberta encerrada por quebra de linha; lista fechada distribuída em múltiplas linhas; vírgula de continuação e agrupamentos internos. Rejeitar lista aberta sem término inequívoco, S; antes de conteúdo e delimitadores desequilibrados. Preservar o ponto de 4.R3 e o sinal de R-3. Casos propostos, não executados.

## Independência posicional declarativa

Exemplos equivalentes:
```text
BPM120 4R4 K4c4 I(suave,intenso) X(alegre,sereno) S(4(c d e)4,2(g f e)4) i1 x2 (s1 s2)
```
```text
i1 x2 (s1 s2) S(4(c d e)4,2(g f e)4) X(alegre,sereno) I(suave,intenso) K4c4 4R4 BPM120
```

Ambas as entradas têm a mesma estrutura resolvida e duração de 18 unidades (9/4 s). Casos adicionais:

| Entrada | Resultado esperado |
|---|---|
| `4c4 BPM120 R4 4d4` | C4 seguido de D4; 1 s |
| `s1 S(s2,4c4) BPM120 R4` | Referência antecipada válida; C4, 1/2 s |
| `s1 S(s2,s1) BPM120 R4` | Inválido: ciclo indireto |
| `s1 S(s1) BPM120 R4` | Inválido: ciclo direto |
| `s2 S(4c4) BPM120 R4` | Inválido: índice inexistente |
| `BPM120 4c4 BPM120 R4` | Redundância consistente; 1/2 s |
| `BPM120 4c4 BPM90 R4` | Inválido: conflito global |
| `I(suave,intenso) I(intenso,suave) BPM120 R4 i1 4c4` | Inválido: conflito de lista indexada |
| `BPM120 R4 (4c4 BPM90 4d4)` | Inválido: declaração dentro de bloco musical |

Testar também inversão de itens I/X/S e inversão de eventos sequenciais: essas alterações não são equivalências posicionais. Os casos são propostas, não testes executados.

## Aglutinação, seleção implícita e supressão I/X

Em todos os casos, o prefixo temporal é `BPM120 4R4`, salvo indicação diversa. Estes são casos de conformidade propostos, ainda não executados no NOTAL.

| Entrada adicional | Resultado esperado |
|---|---|
| `I(a,b) X(c,d) ix2 4c4` | intenção b, expressão d |
| `I(a,b) X(c,d) i1x2 4c4` | intenção a, expressão d |
| `I(a,b) X(c,d) x2i1 4c4` | equivalente ao anterior |
| `ix 4c4 I(a) X(b)` | intenção a, expressão b; referência antecipada |
| `i 4c4 I(a)` | intenção a |
| `x 4c4 X(b)` | expressão b |
| `I(a,b) X(c) ix 4c4` | inválido: intenção ambígua |
| `ix 4c4 I(a)` | inválido: X ausente |
| `I(a) X(b,c) ix2 4c4` | inválido: i2 inexistente |
| `ix0 4c4` | válido, ambas ausentes, sem exigir listas |
| `I(a) X(b) ix1 (4c4 i0 4d4 x0 4e4 ix0 4f4 4g4)` | pares (a,b), (ausente,b), (a,ausente), (ausente,ausente), (a,b); 20 unidades |
| `I(a,b) X(c) ix1 (i0 (4c4 i2 4d4 4e4) 4f4)` | pares (ausente,c), (b,c), (ausente,c), (a,c) |
| `I(a) X(b) ix1 [i0 s1 s1] S(4c4)` | dois ramos simultâneos, (ausente,b) e (a,b) |
| `I(a) X(b) i0x1 4c4` | ausência de intenção, expressão b |
| `I(a) i0 i1 4c4` | inválido: seletores contraditórios no mesmo prefixo |
| `I(a) i1 i1 4c4` | redundância válida |
| `ix0 4p` | inválido: ausência de objeto tonal |
| `s0 S(4c4)` | inválido: zero não é índice S |
| `0c4` | inválido: temporizador zero |
| `4c4^0` | inválido: repetição zero |

A comparação deve preservar as durações e os escopos de cada família. Supressão explícita não deve ser descartada ao normalizar uma estrutura reutilizável.

## Restauração do superior imediato

Com `BPM120 4R4 I(suave,intenso) X(sereno,alegre) ix1 (4c4 ix2 (4d4 ix0 (4e4 4f4) 4g4) 4a4)`, exigir pares efetivos (1,1), (2,2), (0,0), (0,0), (2,2), (1,1), duração total de 24 unidades (3 s). Caso proposto, não executado.

## Independência dos metadados

Casos de conformidade conceituais (sem impor formato de serialização, ainda em estudo): resolver `BPM120 4R4 4e4` sem metadados e com cada uma das indicações de violão padrão (corda 1/casa 0; corda 2/casa 5; corda 3/casa 9). Exigir Mi4, ataque zero, duração nominal 1/2 s e a mesma estrutura em todos os casos. Alterar clave ou instrumento, ou remover os metadados, preserva a resolução. Uma digitação incompatível deve gerar diagnóstico do adaptador, não alteração silenciosa da altura. A reprodução pode variar em timbre. Casos propostos, não executados.

## Transições — casos candidatos ainda não executados

Com BPM120 R4:

| Entrada | Expectativa |
|---|---|
| `tS{4e4 4g4 4a4}` | E4→G4→A4; três estados nominais de 1/2 s |
| `tS{4(e g a)4}` | Mesmas alturas, durações de origem e relações; árvore distinta |
| `tS{4a4 4g4 4e4}` | Direção inversa |
| `tS{4e4 4g4` | Delimitador não fechado: erro |

A soma nominal de referência é 3/2 s nos três exemplos completos; não é medição de áudio nem definição geral da duração de transição. Testar ainda composição com técnicas individuais, aninhamento e referências S; decisões sobre ataques, curvas e pareamento de vozes permanecem pendentes. Ver [transições](transicoes.md).


## Oitavas absolutas e duração sem teto — decisão de 18/12/2026

Casos adicionais propostos, não executados nesta revisão. Usar `BPM120 R4` salvo indicação contrária.

| Entrada | Resultado esperado |
|---|---|
| `4c0` | C0, 1/2 s |
| `4c-1` | C-1, 1/2 s |
| `4ceg-1ce0` | C-1 E-1 G-1 C0 E0 simultâneos, 1/2 s |
| `4(c d e)-2` | C-2 D-2 E-2 sucessivos, 3/2 s |
| `4(c d4 e)0` | C0 D4 E0 sucessivos, 3/2 s |
| `-4c-1` | C-1, domínio divisivo, 1/8 s |
| `4c0 -4e4` | C0 e E4 sucessivos, 5/8 s |
| `2e4` | 1/4 s |
| `999e4` | 999/8 s, um evento nominal |
| `-999e4` | 1/1998 s, um evento nominal |
| `(4c4 999p 4e4)` | ataques em 0 e 1003/8 s, duração total 1007/8 s; pausa não encerra a composição |
| `9007199254740993e4` | duração exata 9007199254740993/8 s ou diagnóstico explícito de capacidade; não arredondar |
| `0e4`, `-0e4`, `0p` | inválidos: magnitude zero |
| `4c-`, `4c-1.5` | inválidos: oitava incompleta ou não inteira |
| `4p-1` | inválido: oitava explícita em pausa |

Verificar preservação de altura, duração racional, fonte, escopos e continuidade. Restrições de MIDI, áudio, precisão numérica ou recursos devem ser diagnosticadas separadamente de erro normativo. Não exigir execução acústica de eventos extremos para validar sua estrutura.


## Fronteiras obrigatórias entre eventos

Casos propostos, não executados. Com BPM120 R4:

| Entrada | Resultado esperado |
|---|---|
| `4(e f 8d 8a)4` | E4 F4 D4 A4 sucessivos; magnitudes 4, 4, 8, 8; total 3 s |
| `4(ef)4` | E4 F4 simultâneos; 1/2 s |
| `4(e 8d)4` | E4 e D4 sucessivos; 3/2 s |
| `4(e8d)4` | E8 D4 simultâneos; 1/2 s |
| `4(e8d8a)4` | E8 D8 A4 simultâneos; 1/2 s |
| `ts(4(e f 8d 8a)4)` | quatro eventos qualificados por staccato, conforme extensão técnica |

Substituir os espaços entre filhos por tabulações ou quebras de linha, ou multiplicar os espaços, deve preservar a estrutura. Não remover espaços obrigatórios na normalização. Comparar árvores e alturas, não apenas duração.


## Esclarecimentos de escopo e listas — casos propostos

Com BPM120 4R-1, `ts(4e4 4f4 8d4 8a4)`, `ts(4(e f)4 8(d a)4)` e `ts(4(e f 8(d a))4)` têm quatro eventos com magnitudes 4,4,8,8, oitava 4, staccato e total nominal 3/8 s; árvores distintas. `ts(tS{8a4 8c4} 8d4 8f4)` qualifica todos os eventos por staccato e apenas A4→C4 por slide; não pressupõe execução sonora. `ts(4c4 t0(4d4 tv(4e4)) 4f4)` tem qualificações s, nenhuma herdada, v, s. `t0(4c4)` é válido sem T. `T(legato,pizzicato)` e `T: legato,pizzicato;` definem a mesma lista. `S(4(e f)4 8(a b)4,4(c d e)5)` possui dois itens, o primeiro com quatro eventos. `BPM120;4R-1;T(legato);t1(4c4);4d4` equivale à forma com quebras de linha externas no lugar dos pontos e vírgulas. Comparar estrutura, escopos e referências; não presumir execução acústica nem homologação. Casos não executados.
