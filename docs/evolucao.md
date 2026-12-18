# Evolução e decisões abertas

## Confirmado pelo desenvolvimento conceitual
Identidade e pronúncia; duração frontal; alfabeto cromático cCdDefFgGaAb; pausa p; acorde por justaposição; múltiplos grupos de oitava; manutenção da blocagem; predefinições I/i, X/x, referências temporais e S/s. Dualidade temporal: temporizador inteiro não nulo, domínio multiplicativo referido a UPM e divisivo referido a BPM, R sinalizado explícito ou domínio implícito por frequência única, normalização inteira. A evolução da NOTAM deve ser orientada por seus fundamentos e pelas necessidades da música e da programação musical.

## Convenções de trabalho
Parênteses sequenciais e colchetes simultâneos; herança de atributos; ^ como repetição; itens indexados a partir de 1, zero reservado à supressão de i/x; temporizadores escritos inteiros; referências S acíclicas, anteriores ou antecipadas. Estas convenções estão documentadas para revisão, não congeladas como padrão estável.

## Pendências prioritárias
1. Fechamento de compassos/ciclos: agrupamento métrico implícito, acentuação, anacruse e validação; K/k e figura da pulsação já declarados.
2. Continuidade: ligaduras, legato, glissando, ataque e sustentação.
3. Escopo e precedência restantes: persistência além do objeto tonal, repetição; política para ramos paralelos desiguais.
4. Efeitos: catálogo fixo versus predefinições, proposta M/m, parâmetros e unidades; não reservar r/v antes de decisão.
5. Dinâmica, intensidade, valores absolutos e referenciais, afinação e andamento variável.
6. Letras, fonética, alinhamento silábico, uníssono e coral; ruído e percussão.
7. Gramática inequívoca, limites de expansão, diagnósticos, normalização, versão e suíte executável de conformidade.
8. Licença e governança da especificação.

## Estratégia
Preservar símbolos livres; usar famílias indexadas e identificadores compostos. Separar semântica estrutural de interpretação e síntese. Desenvolver um analisador sintático, uma árvore de sintaxe abstrata (AST) e um validador de durações racionais exatas, referências temporais e normalização inteira como recursos independentes. A especificação é a fonte normativa; nenhuma implementação determina suas regras. Não publicar como versão estável antes de consolidar as pendências.

## Decisões consolidadas nesta revisão

R substitui DIV e T. |R|=UPM/BPM, sinal seleciona domínio; BPM isolado implica negativo, UPM isolado positivo, sem impor razão unitária. Se ambas as frequências coexistem sem R, a magnitude é dedutível, o sinal não. Seletores locais são absolutos; magnitude e domínio são herdados independentemente; S resolve no contexto de invocação. Intenções e expressões são modificadores de estruturas tonais, não expressões autônomas. Ordem textual de tons não altera as alturas simultâneas. Normalização temporal e compatibilização métrica são distintas; uma frequência maior pode representar razões sustentadas sem novos operadores. Ver [Teoria da Dualidade Temporal](dualidade-temporal.md).

Permanecem abertas: sintaxe completa de descritores textuais e escapes, vinculação e persistência de modificadores, mudanças de andamento/referência, continuidade, métrica e limites computacionais. UTR e MDUM são conceitos, não cabeçalhos normativos nesta revisão. Não introduzir frações literais no temporizador frontal. Preservar fonte autoral e equivalência estrutural. As regras são conceitualmente consolidadas, não constituem uma versão estável nem testes executados.

## Revisão de 17/12/2026

Cabeçalho compacto por justaposição de complementos fixos (BPM48, UPM480, 4.R3, K6c8); dois-pontos e ponto e vírgula dispensáveis, mas admitidos como delimitadores auxiliares. K/k combina modo, tônica e compasso; prefixo de R declara a figura da pulsação sem modificar a razão sinalizada. O ponto representa figura pontuada. A declaração parcial de tonalidade/compasso, agrupamentos implícitos, mudanças locais, textos livres e instrumentação/clave permanecem em estudo; não reservar símbolos adicionais por antecipação. Listas I/X/S admitem parênteses externos ou término explícito por ponto e vírgula/quebra de linha externa. Vírgulas separam itens.

## Equivalência sintática

Escrita linear ou expandida, introdutor opcional ':' e terminador ';' são admitidos quando inequívocos. O parser pode converter esses sinais auxiliares em espaço e marcador de término, preservando escopos e limites antes de compactar espaços. A normalização sintática é distinta da temporal. A forma parentetizada é candidata canônica; textos livres e escapes permanecem abertos.

## Independência posicional e NOTAL

Consolidada a liberdade posicional de declarações globais no nível externo e de referências antecipadas válidas e acíclicas. A resolução exige coleta global e validação de dependências antes de calcular a composição. A ordem interna das listas, dos eventos sequenciais e o escopo de modificadores permanecem significativos. Redundâncias não podem introduzir conflitos nem redefinições implícitas. Mudanças locais permanecem em estudo.

NOTAL é o nome do ambiente experimental de teste e validação da NOTAM. A implementação experimental inicial está em notal/, separada da especificação. Ainda não é interpretador de conformidade. A linguagem e sua especificação não dependem do NOTAL; o ambiente deve servir à validação da especificação, não determinar suas regras.

## Seletores compactos e supressão

Consolidadas as formas ixN, iNxM, xMiN, índices implícitos somente para listas unitárias e os seletores i0/x0/ix0 como negativa de aplicação, com interrupção explícita de herança e restauração lexical. As listas continuam independentes e indexadas a partir de 1. A ausência não representa inversão de significado. ! e índices negativos não são adotados. A implementação no NOTAL ainda requer atualização e testes.

## Independência dos metadados instrumentais

Consolidado o princípio de que instrumento, clave, afinação instrumental, corda, casa e digitação são metadados opcionais, sem efeito na resolução algébrica. Podem orientar apresentação e realização acústica. O formato de associação e intercâmbio permanece aberto; não reservar símbolos musicais para tais campos nesta revisão. O princípio não altera as regras I/X nem a independência da NOTAM em relação a aplicações.

## Decisão autoral: transições

Chaves representam transição na álgebra em extensão; parênteses e colchetes conservam seus papéis. As duas formas `tS{4e4 4g4 4a4}` e `tS{4(e g a)4}` são aprovadas quanto à estrutura relacional e herança. Detalhes temporais, catálogo t/T, parâmetros, combinações, gramática integrada e realização ainda exigem consolidação. Técnicas pertencem a Code, não à linha X. Ver [transições](transicoes.md).


## Decisão autoral de 18/12/2026: registros absolutos e duração

Oitavas inteiras absolutas, incluindo zero e negativos; não são deslocamentos relativos. Temporizadores com magnitude inteira estritamente positiva sem teto normativo. Duração física resolvida positiva e finita, sem limiar de percepção ou de conveniência musical. Pausa longa não encerra a composição. Limites computacionais permanecem decisões de implementação, não restrições da linguagem. A regra vigente está na seção 1 da [especificação](especificacao-v0.1.md). Gramática e casos propostos foram atualizados; implementação e homologação desta revisão ainda precisam de verificação.


## Esclarecimentos autorais após revisão externa — 18/12/2026

A revisão documental externa (DeepSeek) motivou explicitar regras gerais, não criar exceções por combinação: escopo integral e aninhado dos modificadores; T indexável e convencionado; t0 suprime a família técnica com restauração de escopo; futuros catálogos I/X; listas compostas separadas por vírgula; ponto e vírgula equivalente à quebra de linha entre estruturas completas. Ver especificação §§6.3 e modelo geral dos modificadores. Pendências de realização, gramática integrada e compatibilidade permanecem distintas das decisões estruturais. Estes esclarecimentos prevalecem sobre propostas anteriores incompatíveis; não constituem homologação do NOTAL.
