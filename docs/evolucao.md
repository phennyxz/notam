# Evolução e decisões abertas

## Confirmado pelo desenvolvimento conceitual
Identidade e pronúncia; duração frontal; alfabeto cromático cCdDefFgGaAb; pausa p; acorde por justaposição; múltiplos grupos de oitava; manutenção da blocagem; predefinições I/i, X/x, referências temporais e S/s. Unidade discreta fundamental, temporizador inteiro positivo e declarações suficientes e consistentes de UPM, MDUM ou BPM/DIV. A evolução da NOTAM deve ser orientada por seus fundamentos e pelas necessidades da música e da programação musical.

## Convenções de trabalho
Parênteses sequenciais e colchetes simultâneos; herança de atributos; ^ como repetição; índices a partir de 1; duração inteira; referências S acíclicas e anteriores. Estas convenções estão documentadas para revisão, não congeladas como padrão estável.

## Pendências prioritárias
1. Fechamento de compassos/ciclos: agrupamento métrico, anacruse e validação.
2. Continuidade: ligaduras, legato, glissando, ataque e sustentação.
3. Escopo e precedência: i/x, herança, referências, repetição; política para ramos paralelos desiguais.
4. Efeitos: catálogo fixo versus predefinições, proposta M/m, parâmetros e unidades; não reservar r/v antes de decisão.
5. Dinâmica, intensidade, valores absolutos e referenciais, afinação e andamento variável.
6. Letras, fonética, alinhamento silábico, uníssono e coral; ruído e percussão.
7. Gramática inequívoca, limites de expansão, diagnósticos, normalização, versão e suíte executável de conformidade.
8. Licença e governança da especificação.

## Estratégia
Preservar símbolos livres; usar famílias indexadas e identificadores compostos. Separar semântica estrutural de interpretação e síntese. Desenvolver um analisador sintático, uma árvore de sintaxe abstrata (AST) e um validador de durações inteiras e referências temporais exatas como recursos independentes. A especificação é a fonte normativa; nenhuma implementação determina suas regras. Não publicar como versão estável antes de consolidar as pendências.

## Decisão temporal
A teoria de conversão entre frequência, duração e agrupamento está consolidada na especificação. Permanecem em revisão a sintaxe final dos cabeçalhos, o tratamento de BPM isolado, as mudanças de base e a métrica. Não reintroduzir frações no temporizador frontal.
