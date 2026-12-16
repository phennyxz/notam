# NOTAM v0.1 — especificação preliminar

Data: 16/12/2026. Português brasileiro. Pronúncia: notami.
Notação Ordenada de Tons por Álgebra Musical. Musical qualifica a álgebra e a finalidade da linguagem. A NOTAM existe por seus próprios fundamentos e em favor da música. Seu propósito é estabelecer uma ligação lógica entre a música e a programação musical, permitindo representar, organizar, transformar, validar e interpretar expressões musicais independentemente de plataformas, produtos e implementações.

## 1. Núcleo
A notação é sensível a maiúsculas e minúsculas. O alfabeto cromático, em ordem ascendente, é cCdDefFgGaAb: Dó, Dó sustenido/Ré bemol, Ré, Ré sustenido/Mi bemol, Mi, Fá, Fá sustenido/Sol bemol, Sol, Sol sustenido/Lá bemol, Lá, Lá sustenido/Si bemol, Si. A distinção enarmônica para edição de partituras fica em aberto.
p representa pausa, sem altura.

Um evento contém duração frontal em tempos, um ou mais grupos de tons e respectivas oitavas posteriores. 1e4 é um tempo de Mi na quarta oitava. 5p é cinco tempos de silêncio. Não se emprega posicionamento absoluto @ no núcleo sequencial. A posição resulta da composição.
Durações decimais e fracionárias positivas são propostas de trabalho (0.5e4, 1/3e4), com cálculo racional exato. Não confundir duração musical e duração física.

## 2. Acordes
A justaposição tonal é simultaneidade elementar: 1ceg4 é um acorde de um tempo. Cada oitava encerra o grupo tonal anterior: 1ceg3ce4 é o Dó maior aberto do violão em afinação padrão (C3 E3 G3 C4 E4). A duração frontal vale para todos os grupos. A duplicação de uma altura e sua eventual multiplicidade de vozes permanecem abertas.

## 3. Blocos e árvores
Espaço separa eventos/expressões. Parênteses agrupam sucessivamente: (1c4 1e4) dura 2 tempos. Colchetes agrupam em paralelo: [2c3 (1e4 1g4)] dura 2 tempos. Filhos podem ser eventos ou blocos. Acordes elementares não exigem colchetes. Blocos paralelos têm origem temporal comum; sua duração nominal é o máximo das durações dos ramos. O comportamento acústico após o término nominal não integra esse cálculo.

## 4. Herança
Duração antes e oitava depois do bloco fornecem atributos aos descendentes que não os explicitam. 1(c d e)4 equivale a 1c4 1d4 1e4; 2(ceg)4 equivale a 2ceg4. 1(c d 2e f5)4 equivale a 1c4 1d4 2e4 1f5. O valor explícito prevalece; na herança aninhada, o ancestral mais próximo prevalece (proposta de resolução). Pausas ignoram oitava. Sem atributos suficientes, um evento tonal não pode ser resolvido.

## 5. Repetição
O operador provisório ^N concatena N execuções da expressão precedente. 1ceg4^4 dura 4 tempos e difere de 4ceg4, que é sustentado. (1c4 2e4)^3 dura 9 tempos. N é inteiro positivo na proposta inicial. Repetição não se confunde com duração frontal; * não recebe função normativa.

## 6. Álgebra temporal
D(evento)=duração frontal resolvida; D(pausa)=duração frontal; D(sequência)=soma dos filhos; D(paralelo)=máximo dos filhos; D(B^N)=N vezes D(B). Com BPM constante e unidade de tempo compatível, segundos=60 vezes tempos/BPM. Afinação, unidade de pulsação, mudanças de andamento e fechamento de compassos ainda exigem regras. Igualdade temporal não implica igualdade musical.

## 7. Predefinições
Declarações precedem a execução. Dois-pontos introduzem valores, vírgula separa itens no nível superior e ponto e vírgula termina a declaração. Identificadores de declaração são distintos do alfabeto tonal por contexto.
```text
BPM:120;
I:ataque,intenso;
X:alegre,eufórico;
S:4(gfa)4,4(ae)4;

i2 x1 4e4 s1 s2 8f4 8g4
```
I/i define/invoca intenção; X/x define/invoca expressão; S/s define/invoca expressões musicais reutilizáveis. Índices iniciam em 1. BPM positivo estabelece andamento. i2 e x1 selecionam contextos sem duração; s1 insere expressão com duração própria. O exemplo dura 28 tempos. Escopo e restauração de i/x são provisórios: seleção persistente no escopo corrente, com possível aplicação local a bloco ou evento a formalizar.
S pode representar acordes, sequências, paralelismo e repetições; s1^2 repete a expressão referenciada. Como política preliminar, referências internas a S apontam somente a itens anteriormente declarados; ciclos e índices inexistentes são rejeitados. Não há execução arbitrária de código.

## 8. Modificadores
Não há catálogo normativo de efeitos. r e v foram exemplos experimentais, não palavras reservadas. M/m é uma proposta de família indexada para efeitos parametrizados com identificadores semânticos padronizados, ainda não aprovada. Escopo, ordenação, caudas acústicas e parâmetros permanecem abertos. Preservar letras disponíveis e preferir famílias extensíveis a alocações individuais.

## 9. Conformidade
O núcleo estrutural deve ter interpretação inequívoca, duração verificável e referências resolvíveis. Intenção e expressão não garantem síntese idêntica em motores diferentes. Implementadores devem declarar capacidades e não silenciar incompatibilidades. Os casos publicados são especificações de teste, não testes já executados.
