# NOTAM

**Notação Ordenada de Tons por Álgebra Musical** — pronúncia oficial: *notami*.

Linguagem declarativa, formal e algébrica para representar música, independente de instrumento, sintetizador ou editor. O termo Musical qualifica tanto a álgebra quanto a finalidade da notação.

A NOTAM existe em favor da música e por seus próprios fundamentos. Sua finalidade é estabelecer uma ligação lógica entre a música e a programação musical, por meio de uma representação simbólica, composicional e matematicamente verificável. Sua definição não depende de qualquer plataforma, produto ou implementação.

**Estado:** rascunho de especificação v0.1, 17/12/2026. Há um núcleo experimental no NOTAL, ainda sem garantia de conformidade em produção.

## Exemplo

```text
BPM120 R4
I ataque,intenso
X alegre,eufórico
S 4(gfa)4,4(ae)4

i2 x1 (4e4 s1 s2 8f4 8g4)
```

A composição tem 28 unidades temporais (3,5 segundos nominais a 120 BPM com R4). As referências s1 e s2 inserem acordes de quatro unidades cada.

## Fundamento temporal

BPM estabelece pulsações por minuto; UPM estabelece unidades de referência por minuto. R é a razão sinalizada: |R|=UPM/BPM; positivo seleciona multiplicação da unidade UPM, negativo seleciona divisão da pulsação BPM. Sem R, BPM isolado implica domínio divisivo e UPM isolado implica multiplicativo, sem inventar a frequência faltante. Sinais locais selecionam domínios absolutos. As durações são resolvidas racionalmente e podem ser normalizadas em uma grade inteira comum (MDUM). A compatibilidade métrica é adicional quando requerida.

## Cabeçalho compacto

`BPM48 4.R3 K6c8` indica 48 pulsações por minuto, semínima pontuada, razão multiplicativa 3, Dó maior e compasso 6/8. Os complementos de formato conhecido são justapostos ao identificador, dispensando dois-pontos e ponto e vírgula, que continuam aceitos como delimitadores auxiliares. O ponto em 4. indica figura pontuada. A expressão musical pode omitir contexto harmônico e métrico quando desnecessário.

A composição pode ocupar uma única linha. Listas podem ser delimitadas por parênteses, como `I(suave,intenso)`, ou por terminador, como `I: suave,intenso;`. A normalização lexical preserva os limites de declaração e é independente da normalização temporal.

## Independência posicional declarativa

Declarações globais podem aparecer antes, depois ou entre expressões completas no nível externo. Referências podem anteceder suas definições, desde que válidas e acíclicas. A ordem das declarações é livre; a ordem dos eventos, dos itens indexados e o escopo dos modificadores continuam significativos. Conflitos globais são erros.

## Seletores compactos I/X

`ix1` equivale a `i1 x1`; `i1x2` e `x2i1` equivalem a `i1 x2`. `i`, `x` e `ix` omitem índices somente quando cada lista solicitada contém um único item. `i0`, `x0` e `ix0` suprimem explicitamente a herança correspondente no objeto tonal, restaurando o contexto exterior ao sair. Zero não é item de lista nem temporizador válido. A supressão não é inversão semântica. Ver a [especificação](docs/especificacao-v0.1.md#seletores-de-intenção-e-expressão-aglutinação-índice-implícito-e-supressão).

## Oitavas e duração

Oitavas são inteiros absolutos, inclusive zero e negativos (`4c-1`). A magnitude do temporizador é inteira positiva sem teto normativo; a duração física resolvida é positiva e finita. Pausas longas não encerram a composição. Limites do executor não restringem a validade da linguagem. Ver a [especificação](docs/especificacao-v0.1.md#oitavas-absolutas-e-duração-dos-eventos).

## NOTAL

NOTAL é o ambiente experimental de teste e validação da NOTAM. A primeira versão alpha está em [notal/](notal/README.md). A especificação da linguagem é independente desse ambiente e de qualquer implementação. O NOTAL é consumidor da linguagem, não fonte normativa.

## Documentação

- [Especificação v0.1](docs/especificacao-v0.1.md)
- [Teoria da Dualidade Temporal](docs/dualidade-temporal.md)
- [Gramática preliminar](docs/gramatica.md)
- [Casos de conformidade](docs/conformidade.md)
- [Questões abertas e evolução](docs/evolucao.md)

## Princípios

Economia simbólica; ordenação temporal; determinação estrutural; integridade matemática; composição recursiva; independência instrumental; extensibilidade sem desperdício de símbolos.

A dimensão estrutural deve ser determinística; a dimensão interpretativa pode depender das capacidades do executor. A licença da especificação e de futuras implementações ainda não foi escolhida.

## Independência instrumental e metadados

Instrumento, clave, corda, casa e digitação são metadados opcionais de apresentação ou realização, não componentes obrigatórios da expressão musical. Alterá-los ou removê-los não modifica sua resolução algébrica. Ver a [especificação](docs/especificacao-v0.1.md#independência-dos-metadados-instrumentais-e-de-apresentação).

## Extensão de transições

A decisão autoral distingue `()` (sucessão), `[]` (simultaneidade) e `{}` (transição). Exemplo aprovado para a extensão: `tS{4(e g a)4}`, equivalente relacionalmente a `tS{4e4 4g4 4a4}`. A semântica temporal completa e a implementação ainda estão pendentes. Ver [Transições e técnicas](docs/transicoes.md).


## Modelo de modificadores e listas

I/i, X/x e T/t compartilham seleção por índice e supressão de família (`i0`, `x0`, `t0`). T possui códigos convencionados; I/X terão tabelas futuras. Modificadores abrangem descendentes segundo a natureza da influência e do delimitador. Listas usam vírgulas entre itens compostos; ponto e vírgula equivale à quebra de linha entre estruturas completas. Ver [especificação](docs/especificacao-v0.1.md). Não confundir decisões estruturais com suporte de execução no NOTAL.
