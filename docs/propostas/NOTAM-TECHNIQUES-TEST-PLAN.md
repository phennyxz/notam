# Plano de homologação t/T — proposta normativa pendente de aprovação

Nenhum caso deste plano foi executado contra t/T: a implementação ainda não existe. Pré-condição: aprovação explícita da proposta ou revisão documentada; nenhuma alteração automática aos 184 requisitos inventariados.

1. **Compatibilidade:** rodar todos os testes v0.1 e corpus, comparar estrutura, alturas, tempos, I/X, fonte, normalização e erros; incluir descritores livres X iguais a nomes de técnica e os arquivos legados.
2. **Léxico/gramática:** cada token/capitalização, segmentação única `tsv`, `tt`, `tS`, segmentação máxima `t1v`, `tv1`, `t12v`, `t1s2`, rejeição de zeros iniciais, `T:` com parâmetros e vírgulas aninhadas, whitespace, fim de declaração, delimitadores incompatíveis, truncamento e chaves. Comparar árvore esperada independente.
3. **Declarações:** T depois/antes/entre expressões, índice 1 e último, zero, índice inexistente, itens duplicados, T idênticas e conflitantes, referências S e namespaces I/X; parâmetro ausente, zero, denominador zero, unidade incorreta, repetido e desconhecido. Não há ciclos em T porque seus itens não referenciam T.
4. **Semântica:** evento, acorde, sequência, pausa, paralelo, referência S, repetição interna/externa, aninhamento; aplicações por evento versus relações slide; testar slide único, pausa, acorde e paralelo como erros do primeiro perfil, não como impossibilidades permanentes. O teste deve comparar nós e alvos, não apenas lista achatada nem total.
5. **Composição:** redundância e conflito, ordem textual equivalente de s/v, alvos mistos S/v e S/s/v, preservação hierárquica, pares sem regra de realização marcados como não resolvidos e nenhum efeito de substituição silenciosa. Comparar X com texto `vibrato` e `tv` real.
6. **Temporal:** posições e durações racionais idênticas antes/depois; slide liga eventos sem inventar ataques. Medir reprodução acústica separadamente e só com motor/instrumento conhecidos; não declarar precisão por teste simbólico.
7. **Capacidades e interoperabilidade:** cinco camadas, compatibilidade não determinada sem metadados, instrumento incompatível, sintetizador sem suporte, exportação com extensão preservada e aviso explícito. Casos não suportados não podem ser marcados PASS por descarte silencioso.
8. **Interface:** Code/Letra/Intenção/Expressão nessa ordem, sem nova linha; edição de escopos em Code, aninhamento, sinais textuais alternativos e marcação de extensão em grade/partitura; importação/exportação e undo/redo. Confirmar que edição de X não cria técnica.
9. **Legado:** os nove itens da matriz, intensidade zero, sobreposição, ordem e round-trip, antes/depois com mesmos motores. Comparar áudio somente onde o motor efetivamente implementa o efeito; registrar divergência de timbre e temporização.
10. **Robustez:** seed fixa de árvores geradas, variantes equivalentes de permutação s/v, limites de profundidade e expansão e timeout, unicode inválido em unidades e índices fora de limites declarados; preservar semente e menor reprodução.

Critérios de aceitação: aprovar decisões em aberto, completar gramática integrada e prova/ensaio de unicidade de segmentação, criar expectativas independentes para todos os exemplos, manter resultados históricos, tratar cada limitação declaradamente e passar testes de regressão inclusive UI e round-trip. Áudio não é pré-requisito para validade sintática, mas suporte sonoro anunciado requer teste acústico específico. Classificar requisito não implementado como BLOCKED, não PASS.

## Casos adicionados na revisão

- Para EX-44/48/55/56, comparar os novos resultados propostos aos anteriores sem apagar o histórico de `e7c8600`. Em EX-44 preservar `[1,v]` apesar de redundância; EX-48 verifica relação e qualificações. EX-55/56 preservam identidade não resolvida, não apresentam falso erro lexical.
- Testar EX-58–68: `[v,s,S]`, `[v,1]`, `[1,s,2]`, índice 12, índice 12 ausente, slide descendente e igual, perfil qualificado, parâmetro opaco, fragmentação e rejeição de `t0`. Casos válidos/inválidos exigem oráculos independentes, não construídos pelo parser.
- Gerar seletores com sequências de dígitos e letras; demonstrar `t12`≠`t1t2` (este último é [1,t,2], não [1,2]); testar `t01`, índices fora da lista, caixa e fronteiras com objetos. Preservar sequência bruta e lista de átomos.
- Diferenciar aplicação de `S` e `v` por alvo, e verificar que sintaxe válida mais instrumento/motor incapaz preserva a obra e produz diagnóstico de execução. Para altura igual, não inserir vibrato nem apagar ataques.
- Testar perfis ausentes, desatualizados, nomes e parâmetros opacos, versão conflitante, unidades desconhecidas e entradas que tentem incluir código executável; não executar conteúdo e não converter identidade desconhecida em nome conhecido.
- Supressão localizada não tem sintaxe aprovada: verificar que `t0` é rejeitado e que os exemplos fragmentados mantêm a própria AST; não testar o pseudonó `Supressão` como sintaxe já normativa.

A decisão 7bc54ff acrescenta `{}` como estrutura de transição: testar `tS{4e4 4g4 4a4}` e `tS{4(e g a)4}` para relações equivalentes e árvores distintas, sem afirmar equivalência com `tS(...)` ou execução acústica.

O perfil experimental atual reconhece sintaxe t/T e chaves, mas não substitui este plano: ausência de regra temporal geral, edição gráfica e exportação reversível permanecem lacunas.
