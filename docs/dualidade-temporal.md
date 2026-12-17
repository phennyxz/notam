# Teoria da Dualidade Temporal da NOTAM

Rascunho conceitual v0.1 — 16/12/2026

## 1. Fundamentação
A Notação Ordenada de Tons por Álgebra Musical concilia duas perspectivas de autoria: multiplicação de uma unidade temporal, adequada à representação computacional discreta, e subdivisão de uma referência, familiar à escrita musical. Nenhuma exige superioridade sobre a outra. A liberdade de autoria não deve depender da antecipação da resolução final.

## 2. Referências
UTR é a unidade temporal de referência positiva U, em segundos. UPM é a frequência dessa referência por minuto; BPM é a frequência da pulsação; DIV é a quantidade inteira positiva de unidades de referência por pulsação. Quando aplicáveis, UPM=BPM×DIV e U=60/UPM. A UTR pode ser declarada diretamente (UTR em segundos, sintaxe preliminar), ou determinada por UPM ou BPM/DIV. Declarações redundantes devem ser coerentes. DIV sozinho é insuficiente. BPM sozinho requer convenção inequívoca de DIV=1, ainda em discussão.
MDUM designa a unidade comum da representação normalizada, não necessariamente a UTR nem a duração da nota mais curta. A antiga declaração MDUM como base de autoria fica em revisão; não se deve confundi-la com a UTR.

## 3. Domínios e reciprocidade
O temporizador escrito pertence aos inteiros não nulos. Para U>0, D_U(n)=nU se n>0, e D_U(n)=U/|n| se n<0. Zero é inválido. Todas as durações resolvidas são positivas. O sinal não indica regressão temporal.
Para n positivo, D_U(n)D_U(-n)=U² e D_U(-1)=D_U(1)=U. Os temporizadores são símbolos de operações, não durações aditivas. Por exemplo, D_U(-2)+D_U(-2)=U. A imagem da função elementar não contém todas as razões positivas (por exemplo, 3/2); blocos e repetições podem construir durações compostas, mas a continuidade de uma nota com razão arbitrária ainda requer formalização.

## 4. Escopo e economia
Proposta: -(4c4 2d4 1e4) equivale a (-4c4 -2d4 -1e4). +(4c4 2d4 1e4) seleciona o domínio multiplicativo. O sinal não afeta oitavas, índices ou expoentes de repetição. T:-; ou T:+; pode estabelecer o domínio global, evitando sinais repetidos. O domínio explicitamente selecionado no escopo mais próximo prevalece e o contexto exterior é restaurado ao encerrar o bloco. Estas regras de escopo são propostas; distinguir seleção de inversão relativa (inclusive sinais aninhados) e decidir o domínio padrão antes de fechar a gramática. A notação (bloco)*-1 é uma analogia algébrica, não sintaxe aprovada.

## 5. Álgebra composicional
Após resolver temporizadores e heranças, a duração de sequência é a soma, a duração de paralelo é o máximo e a repetição por N multiplica a duração por N. Referências são resolvidas conforme suas dependências. Igualdade temporal não implica igualdade musical. A equivalência de uma nota sustentada e várias notas repetidas não deve ser presumida.

## 6. Normalização
Toda composição finita com durações e posições nominais racionais admite uma grade inteira comum. Para uma UTR racional e razões reduzidas a_i/b_i, tome L=mmc(b_i). A unidade U/L representa cada duração mediante a_i×L/b_i unidades inteiras. Inclua posições, limites métricos e outras referências que devam permanecer exatas. Pode-se reduzir a grade pelo MDC dos valores inteiros relevantes, obtendo a maior unidade comum compatível (a resolução mínima necessária), sem exigir ocorrência de um evento de duração 1. Não confundir essa unidade com um mínimo matemático absoluto: grades arbitrariamente mais finas também existem.

Exemplo:
```text
BPM:120;
DIV:1;
T:+;

-(4c4 3d4 2e4) +(2f4)
```
Razões 1/4, 1/3, 1/2, 2; L=12; U=1/2 s; unidade normalizada=1/24 s.
```text
UPM:1440;
T:+;

3c4 4d4 6e4 24f4
```
Total: 37 unidades normalizadas = 37/24 s. Se preservar a pulsação original, declarar também BPM:120; DIV:12;. A normalização deve preservar alturas, posições, durações e atributos relevantes; não fundir ataques ou eliminar a fonte autoral. Crescimento do MMC e limites de expansão exigem política explícita; usar aritmética exata, não arredondamento silencioso.

## 7. Estados de representação
Autoral: temporizadores inteiros sinalizados, escopos, heranças e referências.
Resolvida: relações temporais racionais exatas.
Normalizada: grade comum e temporizadores inteiros positivos.
São estados de uma mesma expressão, não linguagens distintas. A normalização não exige substituir a escrita original.

## 8. Limites e princípios
A discretização diz respeito ao tempo nominal; rubato, vibrato, glissando, ataques, caudas e interpretação acústica podem exigir referências próprias e comportamento contínuo. Não se presume equivalência acústica ou artística pela mera equivalência temporal.
Determinação, positividade, dualidade, reciprocidade, herança, composição, normalização, liberdade autoral e independência constituem os fundamentos desta proposta. A complexidade matemática não deve ser obrigatoriamente transferida ao músico.
A teoria não depende de plataformas, instrumentos ou implementações. A sintaxe global e local de domínio, a precedência e a política de referências ainda serão consolidadas.
