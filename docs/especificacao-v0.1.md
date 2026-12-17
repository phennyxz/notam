# NOTAM v0.1 — especificação preliminar

Data: 16/12/2026. Português brasileiro. Pronúncia: notami.
Notação Ordenada de Tons por Álgebra Musical. Musical qualifica a álgebra e a finalidade da linguagem. A NOTAM existe por seus próprios fundamentos e em favor da música. Seu propósito é estabelecer uma ligação lógica entre a música e a programação musical, permitindo representar, organizar, transformar, validar e interpretar expressões musicais independentemente de plataformas, produtos e implementações.

## 1. Núcleo
A notação é sensível a maiúsculas e minúsculas. O alfabeto cromático, em ordem ascendente, é cCdDefFgGaAb: Dó, Dó sustenido/Ré bemol, Ré, Ré sustenido/Mi bemol, Mi, Fá, Fá sustenido/Sol bemol, Sol, Sol sustenido/Lá bemol, Lá, Lá sustenido/Si bemol, Si. A distinção enarmônica para edição de partituras fica em aberto.
p representa pausa, sem altura.

Um evento contém duração frontal em unidades fundamentais, um ou mais grupos de tons e respectivas oitavas posteriores. 1e4 é uma unidade temporal de Mi na quarta oitava. 5p é cinco unidades temporais de silêncio. Não se emprega posicionamento absoluto @ no núcleo sequencial. A posição resulta da composição.
Durações frontais são exclusivamente inteiros positivos. Não confundir duração algébrica e duração física.

## 2. Acordes
A justaposição tonal é simultaneidade elementar: 1ceg4 é um acorde de uma unidade. Cada oitava encerra o grupo tonal anterior: 1ceg3ce4 é o Dó maior aberto do violão em afinação padrão (C3 E3 G3 C4 E4). A duração frontal vale para todos os grupos. A duplicação de uma altura e sua eventual multiplicidade de vozes permanecem abertas.

## 3. Blocos e árvores
Espaço separa eventos/expressões. Parênteses agrupam sucessivamente: (1c4 1e4) dura 2 unidades. Colchetes agrupam em paralelo: [2c3 (1e4 1g4)] dura 2 unidades. Filhos podem ser eventos ou blocos. Acordes elementares não exigem colchetes. Blocos paralelos têm origem temporal comum; sua duração nominal é o máximo das durações dos ramos. O comportamento acústico após o término nominal não integra esse cálculo.

## 4. Herança
Duração antes e oitava depois do bloco fornecem atributos aos descendentes que não os explicitam. 1(c d e)4 equivale a 1c4 1d4 1e4; 2(ceg)4 equivale a 2ceg4. 1(c d 2e f5)4 equivale a 1c4 1d4 2e4 1f5. O valor explícito prevalece; na herança aninhada, o ancestral mais próximo prevalece (proposta de resolução). Pausas ignoram oitava. Sem atributos suficientes, um evento tonal não pode ser resolvido.

## 5. Repetição
O operador provisório ^N concatena N execuções da expressão precedente. 1ceg4^4 dura 4 unidades e difere de 4ceg4, que é sustentado. (1c4 2e4)^3 dura 9 unidades. N é inteiro positivo na proposta inicial. Repetição não se confunde com duração frontal; * não recebe função normativa.

## 6. Álgebra temporal
D(evento)=duração frontal resolvida; D(pausa)=duração frontal; D(sequência)=soma dos filhos; D(paralelo)=máximo dos filhos; D(B^N)=N vezes D(B). A conversão física usa a unidade fundamental resolvida. Afinação, mudanças de andamento e fechamento de compassos ainda exigem regras. Igualdade temporal não implica igualdade musical.

## Base temporal fundamental

A NOTAM distingue a pulsação musical da unidade discreta de sua álgebra. Toda duração nominal de evento ou pausa é um múltiplo inteiro positivo de uma unidade fundamental indivisível (MDUM). O temporizador frontal n expressa a quantidade dessas unidades; não é divisor, frequência ou figura rítmica. Nenhum evento nominal pode durar menos de uma unidade. Posições são inteiros não negativos.

### Grandezas e relações

- UPM: unidades fundamentais por minuto, frequência da base.
- MDUM: menor duração da unidade musical, em segundos.
- BPM: pulsações musicais por minuto.
- DIV: quantidade inteira positiva de unidades fundamentais por pulsação (subdivisor da pulsação, ou agrupador das unidades).

MDUM = 60/UPM; UPM = 60/MDUM; UPM = BPM × DIV; BPM = UPM/DIV; DIV = UPM/BPM.
A duração física nominal de n unidades é n × MDUM = 60n/UPM = 60n/(BPM × DIV), quando essas referências estão disponíveis.

Os modelos de frequência da base, duração da base e subdivisão da pulsação são formas equivalentes de declarar a mesma unidade. A escolha da declaração não altera a álgebra. A pulsação não precisa existir em uma composição sem métrica regular.

### Declarações e determinação inequívoca

Pode-se informar todas as grandezas ou somente as suficientes para resolver uma única base positiva. Não há prioridade silenciosa entre declarações: as redundantes devem ser consistentes. Proposta de política de declaração: UPM ou MDUM isoladas bastam; BPM e DIV juntos bastam; BPM isolado só basta se for explicitamente definido que a pulsação é a unidade (DIV:1), sem presumir subdivisão desconhecida. DIV isolado não basta. Caso UPM e BPM coexistam, DIV deve ser inteiro positivo se representarem o mesmo agrupamento regular. Valores físicos de cabeçalho podem ser racionais exatos; isso não autoriza durações fracionárias de eventos. MDUM usa segundos; decimal com ponto ou razão exata, sem arredondamento na validação. A sintaxe precisa do cabeçalho permanece preliminar.

Exemplos equivalentes de base (125 ms):
```text
UPM:480;
```
```text
MDUM:0.125;
```
```text
BPM:120;
DIV:4;
```
```text
UPM:480;
MDUM:0.125;
BPM:120;
DIV:4;
```
Em qualquer deles, 1c4 dura 125 ms; 4c4 dura 500 ms. As formas que não declaram pulsação não a determinam por si.

BPM:120; DIV:4; UPM:240; é inconsistente. DIV:4; sozinho é insuficiente. Uma expressão sem base resolvida pode ser analisada em unidades abstratas, mas não possui duração física determinada.

### Resolução e normalização

Se forem necessárias subdivisões de uma pulsação em 2, 3 e 4 partes, DIV=mmc(2,3,4)=12 admite todas com durações inteiras de 6, 4 e 3 unidades. Refinar a resolução por um fator inteiro k exige multiplicar UPM, DIV (quando presente), durações e posições em unidades por k e dividir MDUM por k; BPM permanece constante. Uma redução pelo máximo divisor comum é possível se preservar todos os valores temporais e agrupamentos declarados. A unidade mínima representável não precisa ocorrer efetivamente como uma nota de duração 1.

O princípio vale para durações nominais; ataques, caudas acústicas e modulações de execução não são automaticamente limitados à grade. Mudanças de base ao longo da obra e métrica permanecem questões abertas.

## 7. Predefinições
Declarações precedem a execução. Dois-pontos introduzem valores, vírgula separa itens no nível superior e ponto e vírgula termina a declaração. Identificadores de declaração são distintos do alfabeto tonal por contexto.
```text
BPM:120;
DIV:4;
I:ataque,intenso;
X:alegre,eufórico;
S:4(gfa)4,4(ae)4;

i2 x1 4e4 s1 s2 8f4 8g4
```
I/i define/invoca intenção; X/x define/invoca expressão; S/s define/invoca expressões musicais reutilizáveis. Índices iniciam em 1. As referências temporais devem determinar inequivocamente a base conforme a seção anterior. i2 e x1 selecionam contextos sem duração; s1 insere expressão com duração própria. O exemplo dura 28 unidades. Escopo e restauração de i/x são provisórios: seleção persistente no escopo corrente, com possível aplicação local a bloco ou evento a formalizar.
S pode representar acordes, sequências, paralelismo e repetições; s1^2 repete a expressão referenciada. Como política preliminar, referências internas a S apontam somente a itens anteriormente declarados; ciclos e índices inexistentes são rejeitados. Não há execução arbitrária de código.

## 8. Modificadores
Não há catálogo normativo de efeitos. r e v foram exemplos experimentais, não palavras reservadas. M/m é uma proposta de família indexada para efeitos parametrizados com identificadores semânticos padronizados, ainda não aprovada. Escopo, ordenação, caudas acústicas e parâmetros permanecem abertos. Preservar letras disponíveis e preferir famílias extensíveis a alocações individuais.

## 9. Conformidade
O núcleo estrutural deve ter interpretação inequívoca, duração verificável e referências resolvíveis. Intenção e expressão não garantem síntese idêntica em motores diferentes. Implementadores devem declarar capacidades e não silenciar incompatibilidades. Os casos publicados são especificações de teste, não testes já executados.
