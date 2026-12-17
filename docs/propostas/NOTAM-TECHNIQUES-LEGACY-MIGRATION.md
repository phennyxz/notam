# Migração de eventos legados — proposta pendente de aprovação

Não executar migração nesta etapa. A origem é [expressao-grade-legado.md](../expressao-grade-legado.md) e a implementação `notal/src/music/expression.ts` no commit `27f0698`: a grade armazena `kind`, intensidade 0–100 e intervalo em passos; `applyExpression` aplica eventos ativos à nota cujo início está no intervalo, ordenados por início, e ignora intensidade zero. Eventos X atuais como `{text:'staccato'}` são descritores livres, não eventos `{kind:'staccato'}` e nunca entram nesta migração.

| Evento legado | Candidato | Equivalência musical | Parâmetros e informações perdidas | Compatibilidade acústica | Estratégia futura |
|---|---|---|---|---|---|
| normal | ausência de articulação ou limpeza explícita | Não automática: normal altera articulação anterior | Necessita contexto, prioridade e intenção de limpeza; ausência não expressa reset | Pode alterar uma nota previamente articulada | Preservar legado; conversão apenas com regra explícita de reset |
| legato | articulação legato ou relação de continuidade | Parcial; não indica ligação nem ataques | Extensão, início/fim, intensidade e relação entre eventos | Grade aplica duração ×1,08, salvo regras de sequência; não é semântica universal | Preservar nó legado e oferecer proposta de conversão revisável |
| staccato | `s` | Conceitual apenas | Intensidade/limites de alcance e fator sonoro legado não expressos por `s` | Grade aplica duração ×0,5 independentemente da intensidade positiva | Anexar `s` se aprovado e manter extensão legada para reprodução fiel |
| accent | acento | Candidato fora do perfil t/T inicial | Intensidade e escala não definem símbolo único | Grade multiplica velocity por 1,25, sujeita a saturação | Preservar legado até existir especificação de acento |
| crescendo | direção dinâmica crescente | Não equivalência com articulação por nota | Posição, duração, intensidade, curva e nível inicial/final | Fórmula dependente da posição do ataque e velocity | Manter legado, propor direção temporal própria |
| decrescendo | direção dinâmica decrescente | Não equivalência com articulação por nota | Posição, duração, intensidade, curva e nível inicial/final | Fórmula própria dependente da posição dos ataques | Manter legado, propor direção temporal própria |
| vibrato | `v` / vibrato | Parcial: parâmetro legado não é taxa nem profundidade musical padronizada | Intensidade, taxa fixa do motor e unidades não estão mapeadas fielmente | Motor legado usa intensidade em cents e taxa de 5 Hz quando suportado | Preservar envelope e motor de origem; converter valores apenas com unidades verificadas |
| tremolo | `t` / tremolo | Parcial: termo pode significar ataques repetidos ou modulação de amplitude | Intensidade, taxa e subtipo | Motor legado modula ganho a 5 Hz quando suportado | Preservar como tremolo de amplitude legado; não presumir equivalência geral |
| slide | `S` / relação slide | Não automática: legado altera detune por nota | Intervalo em semitons, direção, alvo, duração, instrumentos | Motor aplica rampa de detune; proposta exige dois eventos explícitos | Preservar legado; só sugerir relação quando origem e destino forem identificáveis e aprovados |

O comportamento `staccato`/`legato` acima advém de `timeline` em `music/score.ts`; `accent` atua na velocidade, enquanto dinâmica é interpolada em `applyExpression`; os motores podem tratar efeitos de forma diferente. Uma conversão reversível deve transportar os campos originais, versão e perda conhecida, incluindo o caso de intensidade zero, e comparar os tempos e parâmetros efetivos; nome semelhante não garante equivalência acústica. Não se prometem execuções idênticas entre sintetizadores.

## Efeito da revisão

Misturar técnica por evento e relação em um mesmo prefixo não significa que o slide legado tenha origem e destino inferíveis: um antigo `slide` por nota permanece sem mapeamento automático. A aglutinação por índices e letras também não autoriza presumir que parâmetros de dois eventos legados sejam iguais. A ausência de supressão textual aprovada impede representar algumas interrupções de escopo sem fragmentação; preservar os intervalos legados até existir operação revisada. Esta seção revisa a proposta `e7c8600`, sem migrar nenhum arquivo.

A decisão 7bc54ff estabelece `{}` como transição relacional; ela não prova equivalência de um `slide` legado por nota com uma transição completa. Não atribuir automaticamente curvas ou ataques ao converter.
