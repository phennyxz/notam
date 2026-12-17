# Evolução e decisões abertas

## Confirmado pelo desenvolvimento conceitual
Identidade e pronúncia; duração frontal; alfabeto cromático cCdDefFgGaAb; pausa p; acorde por justaposição; múltiplos grupos de oitava; manutenção da blocagem; predefinições I/i, X/x, referências temporais e S/s. Dualidade temporal: temporizador inteiro não nulo, domínios multiplicativo e divisivo, referência positiva inequívoca e normalização inteira. A evolução da NOTAM deve ser orientada por seus fundamentos e pelas necessidades da música e da programação musical.

## Convenções de trabalho
Parênteses sequenciais e colchetes simultâneos; herança de atributos; ^ como repetição; índices a partir de 1; temporizadores escritos inteiros; referências S acíclicas e anteriores. Estas convenções estão documentadas para revisão, não congeladas como padrão estável.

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
Preservar símbolos livres; usar famílias indexadas e identificadores compostos. Separar semântica estrutural de interpretação e síntese. Desenvolver um analisador sintático, uma árvore de sintaxe abstrata (AST) e um validador de durações racionais exatas, referências temporais e normalização inteira como recursos independentes. A especificação é a fonte normativa; nenhuma implementação determina suas regras. Não publicar como versão estável antes de consolidar as pendências.

## Decisão temporal
A [Teoria da Dualidade Temporal](dualidade-temporal.md) substitui a indivisibilidade durante a autoria. A UTR pode ser subdividida; a MDUM é a unidade comum normalizada. Permanecem em revisão T:+/T:-, domínio padrão, escopo e precedência dos sinais, seleção versus inversão, tratamento de BPM isolado, mudanças de referência, métrica e duração sustentada de razão arbitrária. Não introduzir frações literais no temporizador frontal; resolver racionalmente antes da normalização. Estabelecer limites de crescimento do MMC, preservação da fonte autoral e testes de equivalência estrutural.
