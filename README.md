# NOTAM

**Notação Ordenada de Tons por Álgebra Musical** — pronúncia oficial: *notami*.

Linguagem declarativa, formal e algébrica para representar música, independente de instrumento, sintetizador ou editor. O termo Musical qualifica tanto a álgebra quanto a finalidade da notação.

A NOTAM existe em favor da música e por seus próprios fundamentos. Sua finalidade é estabelecer uma ligação lógica entre a música e a programação musical, por meio de uma representação simbólica, composicional e matematicamente verificável. Sua definição não depende de qualquer plataforma, produto ou implementação.

**Estado:** rascunho de especificação v0.1, 16/12/2026. Não há interpretador de referência nem garantia de conformidade em produção.

## Exemplo

```text
BPM:120;
DIV:4;
I:ataque,intenso;
X:alegre,eufórico;
S:4(gfa)4,4(ae)4;

i2 x1 4e4 s1 s2 8f4 8g4
```

A composição tem 28 unidades temporais (3,5 segundos nominais a 120 BPM com DIV:4). As referências s1 e s2 inserem acordes de quatro unidades cada.

## Fundamento temporal

A unidade fundamental pode ser declarada por UPM (unidades por minuto), MDUM (duração em segundos) ou pela relação BPM × DIV. Declarações suficientes e consistentes devem determinar uma única base. O número frontal multiplica essa unidade por um inteiro positivo. Não há frações nas durações nominais dos eventos.

## Documentação

- [Especificação v0.1](docs/especificacao-v0.1.md)
- [Gramática preliminar](docs/gramatica.md)
- [Casos de conformidade](docs/conformidade.md)
- [Questões abertas e evolução](docs/evolucao.md)

## Princípios

Economia simbólica; ordenação temporal; determinação estrutural; integridade matemática; composição recursiva; independência instrumental; extensibilidade sem desperdício de símbolos.

A dimensão estrutural deve ser determinística; a dimensão interpretativa pode depender das capacidades do executor. A licença da especificação e de futuras implementações ainda não foi escolhida.
