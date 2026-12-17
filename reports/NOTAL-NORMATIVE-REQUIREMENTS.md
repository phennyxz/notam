# Inventário de requisitos normativos NOTAM v0.1

Fonte: `docs/especificacao-v0.1.md`, base `da17090`. Identificadores NR são estáveis nesta versão; não reutilizar ao retirar requisitos. Aspas são fragmentos da especificação. O inventário é uma decomposição analítica, não altera a norma. Ver o JSON para dados estruturados. Os testes da terceira rodada estão na árvore de trabalho e ainda não são parte do commit base.

- total_normative_requirements: 184
- with_any_test: 114
- percent_with_any_test: 61.96
- verified: 0
- percent_verified: 0.0
- partial: 114
- percent_partial: 61.96
- untested: 63
- percent_untested: 34.24
- blocked: 7
- failed: 0

Percentuais usam todos os requisitos normativos identificados como denominador, inclusive BLOCKED; algum teste inclui evidência positiva, negativa ou de fronteira. VERIFIED é conservador: sem plano completo revisado, exemplos passam a PARTIAL. Não corresponde à cobertura de código.

## Requisitos

### NR-001 — §1

- Trecho: “sensível a maiúsculas e minúsculas”.
- Descrição: Distinguir letras maiúsculas e minúsculas na análise.
- Pré-condições: Fonte NOTAM no núcleo.
- Esperado: Distinguir letras maiúsculas e minúsculas na análise.
- Positivos: LEX-01, LEX-02. Negativos: LEX-02, LEX-03. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-002 — §1

- Trecho: “alfabeto cromático, em ordem ascendente”.
- Descrição: Reconhecer os doze símbolos tonais na ordem cromática.
- Pré-condições: Fonte NOTAM no núcleo.
- Esperado: Reconhecer os doze símbolos tonais na ordem cromática.
- Positivos: LEX-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-003 — §1

- Trecho: “p representa pausa, sem altura”.
- Descrição: Resolver p como evento de silêncio sem altura.
- Pré-condições: Fonte NOTAM no núcleo.
- Esperado: Resolver p como evento de silêncio sem altura.
- Positivos: SEM-01, TMP-08. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-004 — §1

- Trecho: “temporizador frontal em relação à referência do domínio”.
- Descrição: Interpretar o temporizador na frente do evento.
- Pré-condições: Fonte NOTAM no núcleo.
- Esperado: Interpretar o temporizador na frente do evento.
- Positivos: SEM-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-005 — §1

- Trecho: “um ou mais grupos de tons”.
- Descrição: Permitir um ou mais grupos de tons por evento.
- Pré-condições: Fonte NOTAM no núcleo.
- Esperado: Permitir um ou mais grupos de tons por evento.
- Positivos: SYN-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-006 — §1

- Trecho: “respectivas oitavas posteriores”.
- Descrição: Associar ao grupo a oitava escrita após ele.
- Pré-condições: Fonte NOTAM no núcleo.
- Esperado: Associar ao grupo a oitava escrita após ele.
- Positivos: SYN-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-007 — §1

- Trecho: “Não se emprega posicionamento absoluto @”.
- Descrição: Não aceitar @ como operador do núcleo sequencial.
- Pré-condições: Fonte NOTAM no núcleo.
- Esperado: Não aceitar @ como operador do núcleo sequencial.
- Positivos: —. Negativos: conformance: fronteiras e símbolos proibidos. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-008 — §1

- Trecho: “A posição resulta da composição”.
- Descrição: Calcular posição relativa a partir da composição.
- Pré-condições: Fonte NOTAM no núcleo.
- Esperado: Calcular posição relativa a partir da composição.
- Positivos: TMP-08. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-009 — §1

- Trecho: “temporizadores escritos são inteiros não nulos”.
- Descrição: Exigir magnitude escrita inteira e não nula.
- Pré-condições: Fonte NOTAM no núcleo.
- Esperado: Exigir magnitude escrita inteira e não nula.
- Positivos: —. Negativos: SYN-02, ROB-01. Fronteira: SYN-02.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-010 — §1

- Trecho: “durações nominais resolvidas são positivas”.
- Descrição: Produzir duração positiva para eventos resolvidos.
- Pré-condições: Fonte NOTAM no núcleo.
- Esperado: Produzir duração positiva para eventos resolvidos.
- Positivos: SEM-01, SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-011 — §2

- Trecho: “justaposição tonal é simultaneidade elementar”.
- Descrição: Resolver tons justapostos como acorde simultâneo.
- Pré-condições: Evento tonal com grupos de notas.
- Esperado: Resolver tons justapostos como acorde simultâneo.
- Positivos: SYN-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-012 — §2

- Trecho: “Cada oitava encerra o grupo tonal anterior”.
- Descrição: Encerrar grupo tonal quando sua oitava ocorre.
- Pré-condições: Evento tonal com grupos de notas.
- Esperado: Encerrar grupo tonal quando sua oitava ocorre.
- Positivos: SYN-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-013 — §2

- Trecho: “duração frontal vale para todos os grupos”.
- Descrição: Aplicar a todos os grupos do acorde a duração frontal.
- Pré-condições: Evento tonal com grupos de notas.
- Esperado: Aplicar a todos os grupos do acorde a duração frontal.
- Positivos: SYN-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-014 — §2

- Trecho: “ordem textual não altera o conjunto de alturas simultâneas”.
- Descrição: Preservar o conjunto de alturas quando reordenados os tons.
- Pré-condições: Evento tonal com grupos de notas.
- Esperado: Preservar o conjunto de alturas quando reordenados os tons.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-015 — §3

- Trecho: “Espaço separa eventos/expressões”.
- Descrição: Separar eventos por espaço.
- Pré-condições: Expressão musical com agrupamentos.
- Esperado: Separar eventos por espaço.
- Positivos: LEX-02, SYN-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-016 — §3

- Trecho: “Parênteses agrupam sucessivamente”.
- Descrição: Resolver parênteses como sequência.
- Pré-condições: Expressão musical com agrupamentos.
- Esperado: Resolver parênteses como sequência.
- Positivos: SYN-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-017 — §3

- Trecho: “Colchetes agrupam em paralelo”.
- Descrição: Resolver colchetes como paralelo.
- Pré-condições: Expressão musical com agrupamentos.
- Esperado: Resolver colchetes como paralelo.
- Positivos: SYN-01, TMP-08. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-018 — §3

- Trecho: “Filhos podem ser eventos ou blocos”.
- Descrição: Permitir eventos e blocos como filhos.
- Pré-condições: Expressão musical com agrupamentos.
- Esperado: Permitir eventos e blocos como filhos.
- Positivos: SYN-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-019 — §3

- Trecho: “Acordes elementares não exigem colchetes”.
- Descrição: Aceitar acorde elementar sem colchetes.
- Pré-condições: Expressão musical com agrupamentos.
- Esperado: Aceitar acorde elementar sem colchetes.
- Positivos: SYN-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-020 — §3

- Trecho: “origem temporal comum”.
- Descrição: Iniciar ramos paralelos na mesma posição.
- Pré-condições: Expressão musical com agrupamentos.
- Esperado: Iniciar ramos paralelos na mesma posição.
- Positivos: TMP-08. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-021 — §3

- Trecho: “máximo das durações dos ramos”.
- Descrição: Resolver duração paralela pelo máximo.
- Pré-condições: Expressão musical com agrupamentos.
- Esperado: Resolver duração paralela pelo máximo.
- Positivos: SYN-01, TMP-08. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-022 — §4

- Trecho: “Magnitude do temporizador antes”.
- Descrição: Herdar magnitude do temporizador de bloco.
- Pré-condições: Objeto dentro de bloco com atributos herdáveis.
- Esperado: Herdar magnitude do temporizador de bloco.
- Positivos: SEM-01, conformance: herança de duração e oitava, com sobreposição local. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-023 — §4

- Trecho: “oitava depois do bloco”.
- Descrição: Herdar oitava declarada no fim do bloco.
- Pré-condições: Objeto dentro de bloco com atributos herdáveis.
- Esperado: Herdar oitava declarada no fim do bloco.
- Positivos: SEM-01, conformance: herança de duração e oitava, com sobreposição local. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-024 — §4

- Trecho: “O valor explícito prevalece”.
- Descrição: Dar precedência ao valor explícito no descendente.
- Pré-condições: Objeto dentro de bloco com atributos herdáveis.
- Esperado: Dar precedência ao valor explícito no descendente.
- Positivos: SEM-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-025 — §4

- Trecho: “ancestral mais próximo prevalece”.
- Descrição: Dar precedência à herança do ancestral mais próximo.
- Pré-condições: Objeto dentro de bloco com atributos herdáveis.
- Esperado: Dar precedência à herança do ancestral mais próximo.
- Positivos: conformance: herança de duração e oitava, com sobreposição local. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-026 — §4

- Trecho: “Pausas ignoram oitava”.
- Descrição: Não atribuir altura a pausas sob herança de oitava.
- Pré-condições: Objeto dentro de bloco com atributos herdáveis.
- Esperado: Não atribuir altura a pausas sob herança de oitava.
- Positivos: SEM-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-027 — §4

- Trecho: “Sem atributos suficientes”.
- Descrição: Rejeitar evento tonal sem atributos suficientes.
- Pré-condições: Objeto dentro de bloco com atributos herdáveis.
- Esperado: Rejeitar evento tonal sem atributos suficientes.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-028 — §5

- Trecho: “concatena N execuções da expressão precedente”.
- Descrição: Repetir em sequência a expressão precedente N vezes.
- Pré-condições: Expressão com repetição.
- Esperado: Repetir em sequência a expressão precedente N vezes.
- Positivos: SYN-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-029 — §5

- Trecho: “N é inteiro positivo”.
- Descrição: Exigir quantidade de repetição inteira positiva.
- Pré-condições: Expressão com repetição.
- Esperado: Exigir quantidade de repetição inteira positiva.
- Positivos: —. Negativos: SYN-02. Fronteira: SYN-02.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-030 — §5

- Trecho: “Repetição não se confunde com duração frontal”.
- Descrição: Distinguir ataques repetidos de um evento sustentado.
- Pré-condições: Expressão com repetição.
- Esperado: Distinguir ataques repetidos de um evento sustentado.
- Positivos: core: pausas, acordes, paralelos e repetição. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-031 — §5

- Trecho: “* não recebe função normativa”.
- Descrição: Não atribuir operação de repetição normativa a asterisco.
- Pré-condições: Expressão com repetição.
- Esperado: Não atribuir operação de repetição normativa a asterisco.
- Positivos: —. Negativos: conformance: fronteiras e símbolos proibidos. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-032 — §6

- Trecho: “D(evento)=duração frontal resolvida”.
- Descrição: A duração do evento corresponde à duração frontal resolvida.
- Pré-condições: Expressão resolvível.
- Esperado: A duração do evento corresponde à duração frontal resolvida.
- Positivos: SEM-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-033 — §6

- Trecho: “D(pausa)=duração frontal resolvida”.
- Descrição: A duração da pausa corresponde à duração frontal resolvida.
- Pré-condições: Expressão resolvível.
- Esperado: A duração da pausa corresponde à duração frontal resolvida.
- Positivos: SEM-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-034 — §6

- Trecho: “D(sequência)=soma dos filhos”.
- Descrição: Somar durações sequenciais.
- Pré-condições: Expressão resolvível.
- Esperado: Somar durações sequenciais.
- Positivos: SYN-01, ROB-04. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-035 — §6

- Trecho: “D(paralelo)=máximo dos filhos”.
- Descrição: Usar o máximo para duração do paralelo.
- Pré-condições: Expressão resolvível.
- Esperado: Usar o máximo para duração do paralelo.
- Positivos: TMP-08. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-036 — §6

- Trecho: “D(B^N)=N vezes D(B)”.
- Descrição: Multiplicar a duração da expressão por N na repetição.
- Pré-condições: Expressão resolvível.
- Esperado: Multiplicar a duração da expressão por N na repetição.
- Positivos: SYN-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-037 — §6

- Trecho: “conversão física usa a referência correspondente ao domínio efetivo”.
- Descrição: Converter usando a referência do domínio efetivo.
- Pré-condições: Expressão resolvível.
- Esperado: Converter usando a referência do domínio efetivo.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-038 — §6.1

- Trecho: “grandezas positivas racionais exatas”.
- Descrição: Tratar BPM como grandeza racional exata positiva.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Tratar BPM como grandeza racional exata positiva.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-039 — §6.1

- Trecho: “grandezas positivas racionais exatas”.
- Descrição: Tratar UPM como grandeza racional exata positiva.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Tratar UPM como grandeza racional exata positiva.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-040 — §6.1

- Trecho: “U+=60/P e U-=60/B”.
- Descrição: Calcular unidade multiplicativa como 60/UPM.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Calcular unidade multiplicativa como 60/UPM.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-041 — §6.1

- Trecho: “U+=60/P e U-=60/B”.
- Descrição: Calcular pulsação divisiva como 60/BPM.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Calcular pulsação divisiva como 60/BPM.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-042 — §6.1

- Trecho: “R é a razão temporal sinalizada, não nula”.
- Descrição: Rejeitar razão R nula.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Rejeitar razão R nula.
- Positivos: —. Negativos: timing: R zero e grade inválida são rejeitados. Fronteira: timing: R zero e grade inválida são rejeitados.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-043 — §6.1

- Trecho: “P=B×r e B=P/r”.
- Descrição: Derivar UPM de BPM e magnitude de R.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Derivar UPM de BPM e magnitude de R.
- Positivos: SEM-03. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-044 — §6.1

- Trecho: “P=B×r e B=P/r”.
- Descrição: Derivar BPM de UPM e magnitude de R.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Derivar BPM de UPM e magnitude de R.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-045 — §6.1

- Trecho: “sinal seleciona o domínio global”.
- Descrição: Selecionar domínio global pelo sinal de R.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Selecionar domínio global pelo sinal de R.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-046 — §6.1

- Trecho: “magnitude pode ser racional positiva”.
- Descrição: Permitir magnitude racional positiva de R.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Permitir magnitude racional positiva de R.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-047 — §6.1

- Trecho: “BPM: negativo; UPM: positivo”.
- Descrição: Selecionar domínio negativo quando há somente BPM.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Selecionar domínio negativo quando há somente BPM.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-048 — §6.1

- Trecho: “BPM: negativo; UPM: positivo”.
- Descrição: Selecionar domínio positivo quando há somente UPM.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Selecionar domínio positivo quando há somente UPM.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-049 — §6.1

- Trecho: “nem inventa a outra frequência”.
- Descrição: Não inferir frequência ausente a partir apenas de BPM ou UPM.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Não inferir frequência ausente a partir apenas de BPM ou UPM.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-050 — §6.1

- Trecho: “magnitude é dedutível, mas não o domínio global”.
- Descrição: Não escolher domínio global quando BPM e UPM coexistem sem R.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Não escolher domínio global quando BPM e UPM coexistem sem R.
- Positivos: —. Negativos: core: erros explícitos. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-051 — §6.1

- Trecho: “R sem frequência não estabelece duração física”.
- Descrição: Rejeitar resolução física quando apenas R está disponível.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Rejeitar resolução física quando apenas R está disponível.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-052 — §6.1

- Trecho: “Declarações redundantes devem satisfazer a relação exatamente”.
- Descrição: Rejeitar BPM, UPM e R inconsistentes.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Rejeitar BPM, UPM e R inconsistentes.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-053 — §6.1

- Trecho: “sem frequência disponível é irresolúvel”.
- Descrição: Rejeitar evento cujo domínio não possui frequência.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Rejeitar evento cujo domínio não possui frequência.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-054 — §6.1

- Trecho: “Não derivar retroativamente a referência autoral”.
- Descrição: Não alterar referência autoral por normalização posterior.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Não alterar referência autoral por normalização posterior.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-055 — §6.1

- Trecho: “D(+n)=n U+=60n/P”.
- Descrição: Calcular duração positiva multiplicando unidade UPM pela magnitude.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Calcular duração positiva multiplicando unidade UPM pela magnitude.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-056 — §6.1

- Trecho: “D(-n)=U-/n=60/(Bn)”.
- Descrição: Calcular duração negativa dividindo pulsação BPM pela magnitude.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Calcular duração negativa dividindo pulsação BPM pela magnitude.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-057 — §6.1

- Trecho: “seletores absolutos, não inversores relativos”.
- Descrição: Tratar sinais locais como seletores absolutos.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Tratar sinais locais como seletores absolutos.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-058 — §6.1

- Trecho: “escopo explícito mais próximo prevalece”.
- Descrição: Aplicar o domínio explícito mais próximo.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Aplicar o domínio explícito mais próximo.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-059 — §6.1

- Trecho: “fechar o bloco restaura o domínio exterior”.
- Descrição: Restaurar domínio ao sair de bloco.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Restaurar domínio ao sair de bloco.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-060 — §6.1

- Trecho: “sinal em evento vale para ele”.
- Descrição: Restringir sinal de evento ao evento.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Restringir sinal de evento ao evento.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-061 — §6.1

- Trecho: “sinal em temporizador de bloco seleciona o domínio do bloco”.
- Descrição: Aplicar domínio sinalizado ao bloco.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Aplicar domínio sinalizado ao bloco.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-062 — §6.1

- Trecho: “fornece a magnitude herdável”.
- Descrição: Herdar magnitude de temporizador de bloco sinalizado.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Herdar magnitude de temporizador de bloco sinalizado.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-063 — §6.1

- Trecho: “Magnitude e domínio são resolvidos independentemente”.
- Descrição: Resolver herança de magnitude independentemente do domínio.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Resolver herança de magnitude independentemente do domínio.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-064 — §6.1

- Trecho: “temporizador local substitui a magnitude herdada”.
- Descrição: Permitir temporizador local substituir magnitude herdada.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Permitir temporizador local substituir magnitude herdada.
- Positivos: SEM-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-065 — §6.1

- Trecho: “herda-se o domínio vigente”.
- Descrição: Herdar domínio vigente quando não há sinal local.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Herdar domínio vigente quando não há sinal local.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-066 — §6.1

- Trecho: “magnitude é distribuída antes da resolução física”.
- Descrição: Distribuir magnitude herdada antes da conversão física.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Distribuir magnitude herdada antes da conversão física.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-067 — §6.1

- Trecho: “Sinais não afetam oitavas, índices ou repetições”.
- Descrição: Não modificar oitava, índice ou repetição pelo sinal de domínio.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Não modificar oitava, índice ou repetição pelo sinal de domínio.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-068 — §6.1

- Trecho: “temporizadores sem sinal são resolvidos no domínio da invocação”.
- Descrição: Resolver temporizadores de S sem sinal no domínio da chamada.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Resolver temporizadores de S sem sinal no domínio da chamada.
- Positivos: conformance: S resolvida no domínio da chamada e sinal interno prevalece. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-069 — §6.1

- Trecho: “sinais explícitos internos prevalecem nos seus escopos”.
- Descrição: Preservar os sinais internos explícitos de S.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Preservar os sinais internos explícitos de S.
- Positivos: conformance: S resolvida no domínio da chamada e sinal interno prevalece. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-070 — §6.1

- Trecho: “Posições são racionais não negativas”.
- Descrição: Produzir posições racionais não negativas.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Produzir posições racionais não negativas.
- Positivos: TMP-08. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-071 — §6.1

- Trecho: “A maior unidade comum exata é MDUM=G/L segundos”.
- Descrição: Calcular MDUM exata pelo MDC e MMC temporais.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Calcular MDUM exata pelo MDC e MMC temporais.
- Positivos: SEM-03. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-072 — §6.1

- Trecho: “frequência normalizada é P_N=60/MDUM”.
- Descrição: Calcular frequência normalizada a partir da MDUM.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Calcular frequência normalizada a partir da MDUM.
- Positivos: SEM-03. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-073 — §6.1

- Trecho: “Zeros não afetam o MDC”.
- Descrição: Excluir zeros do MDC da normalização.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Excluir zeros do MDC da normalização.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-074 — §6.1

- Trecho: “Preserve posições, durações, ataques e atributos relevantes”.
- Descrição: Preservar posições na normalização.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Preservar posições na normalização.
- Positivos: timing: R4 para R12 mantém posições e durações. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-075 — §6.1

- Trecho: “Preserve posições, durações, ataques e atributos relevantes”.
- Descrição: Preservar durações na normalização.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Preservar durações na normalização.
- Positivos: timing: R4 para R12 mantém posições e durações. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-076 — §6.1

- Trecho: “Preserve posições, durações, ataques e atributos relevantes”.
- Descrição: Preservar ataques na normalização.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Preservar ataques na normalização.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-077 — §6.1

- Trecho: “Preserve posições, durações, ataques e atributos relevantes”.
- Descrição: Preservar atributos relevantes na normalização.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Preservar atributos relevantes na normalização.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-078 — §6.1

- Trecho: “Se não existe BPM, não se inventa R”.
- Descrição: Não criar R normalizado sem BPM.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Não criar R normalizado sem BPM.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-079 — §6.1

- Trecho: “normalização não altera o andamento”.
- Descrição: Preservar andamento ao normalizar.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Preservar andamento ao normalizar.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-080 — §6.1

- Trecho: “nunca arredondar silenciosamente”.
- Descrição: Não arredondar silenciosamente a resolução temporal.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Não arredondar silenciosamente a resolução temporal.
- Positivos: SEM-03. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-081 — §6.2

- Trecho: “K6c8 reúne modo maior”.
- Descrição: K maiúsculo indica modo maior.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: K maiúsculo indica modo maior.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-082 — §6.2

- Trecho: “k6c8 indica modo menor”.
- Descrição: k minúsculo indica modo menor.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: k minúsculo indica modo menor.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-083 — §6.2

- Trecho: “tônica usa o alfabeto cromático sensível à caixa”.
- Descrição: Interpretar tônica segundo alfabeto cromático sensível à caixa.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Interpretar tônica segundo alfabeto cromático sensível à caixa.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-084 — §6.2

- Trecho: “tonalidade é contexto harmônico, não proibição de cromatismos”.
- Descrição: Não proibir tons cromáticos fora da tonalidade.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Não proibir tons cromáticos fora da tonalidade.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-085 — §6.2

- Trecho: “K/k não é um evento nem altera alturas ou durações”.
- Descrição: Não gerar evento nem alterar alturas por K/k.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Não gerar evento nem alterar alturas por K/k.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-086 — §6.2

- Trecho: “K/k não é um evento nem altera alturas ou durações”.
- Descrição: Não alterar duração por K/k.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Não alterar duração por K/k.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-087 — §6.2

- Trecho: “figura simples de denominador f vale 1/f”.
- Descrição: Calcular figura simples como fração 1/f de semibreve.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Calcular figura simples como fração 1/f de semibreve.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-088 — §6.2

- Trecho: “com um ponto vale 3/(2f)”.
- Descrição: Calcular figura pontuada como 3/(2f).
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Calcular figura pontuada como 3/(2f).
- Positivos: TMP-07. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-089 — §6.2

- Trecho: “prefixo não altera ”.
- Descrição: Não alterar razão física pelo prefixo de figura.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Não alterar razão física pelo prefixo de figura.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-090 — §6.2

- Trecho: “R sem prefixo continua válido”.
- Descrição: Aceitar R sem figura de pulsação.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Aceitar R sem figura de pulsação.
- Positivos: SEM-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-091 — §6.2

- Trecho: “não determina por si uma figura musical”.
- Descrição: Não inferir figura de pulsação de R sem prefixo.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Não inferir figura de pulsação de R sem prefixo.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-092 — §6.2

- Trecho: “h=(N/d)/v”.
- Descrição: Calcular pulsações métricas por compasso segundo N, d e v.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Calcular pulsações métricas por compasso segundo N, d e v.
- Positivos: TMP-07. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-093 — §6.2

- Trecho: “h×60/BPM segundos”.
- Descrição: Calcular duração de compasso em segundos com figura explícita.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Calcular duração de compasso em segundos com figura explícita.
- Positivos: TMP-07. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-094 — §6.2

- Trecho: “comprimento na grade multiplicativa é h×”.
- Descrição: Calcular comprimento métrico na grade multiplicativa.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Calcular comprimento métrico na grade multiplicativa.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-095 — §6.2

- Trecho: “Preservar a figura de pulsação e K/k ao normalizar”.
- Descrição: Preservar figura de pulsação ao normalizar.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Preservar figura de pulsação ao normalizar.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-096 — §6.2

- Trecho: “Preservar a figura de pulsação e K/k ao normalizar”.
- Descrição: Preservar tonalidade e métrica K/k ao normalizar.
- Pré-condições: Contexto de tonalidade, métrica ou figura.
- Esperado: Preservar tonalidade e métrica K/k ao normalizar.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-097 — §6.3

- Trecho: “admitem justaposição”.
- Descrição: Aceitar declarações fixas compactas com complemento justaposto.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Aceitar declarações fixas compactas com complemento justaposto.
- Positivos: core: formas equivalentes e metadados. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-098 — §6.3

- Trecho: “Dois-pontos são introdutores auxiliares opcionais”.
- Descrição: Aceitar dois-pontos opcionais nas declarações fixas.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Aceitar dois-pontos opcionais nas declarações fixas.
- Positivos: core: formas equivalentes e metadados. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-099 — §6.3

- Trecho: “ponto e vírgula é terminador explícito opcional”.
- Descrição: Aceitar terminador opcional nas declarações fixas.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Aceitar terminador opcional nas declarações fixas.
- Positivos: core: formas equivalentes e metadados. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-100 — §6.3

- Trecho: “Espaços, tabulações e quebras de linha separam unidades lexicais”.
- Descrição: Aceitar os três tipos de separador lexical.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Aceitar os três tipos de separador lexical.
- Positivos: LEX-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-101 — §6.3

- Trecho: “Listas I, X e S admitem duas formas”.
- Descrição: Aceitar listas I/X/S fechadas por parênteses.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Aceitar listas I/X/S fechadas por parênteses.
- Positivos: core: formas equivalentes e metadados. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-102 — §6.3

- Trecho: “conteúdo aberto terminado explicitamente por ponto e vírgula ou quebra de linha”.
- Descrição: Aceitar lista aberta terminada por ponto e vírgula.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Aceitar lista aberta terminada por ponto e vírgula.
- Positivos: core: formas equivalentes e metadados. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-103 — §6.3

- Trecho: “conteúdo aberto terminado explicitamente por ponto e vírgula ou quebra de linha”.
- Descrição: Aceitar lista aberta terminada por quebra de linha.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Aceitar lista aberta terminada por quebra de linha.
- Positivos: core: formas equivalentes e metadados. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-104 — §6.3

- Trecho: “Dois-pontos após o identificador são opcionais”.
- Descrição: Aceitar dois-pontos opcionais em listas.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Aceitar dois-pontos opcionais em listas.
- Positivos: core: formas equivalentes e metadados. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-105 — §6.3

- Trecho: “Vírgulas separam itens no nível da lista”.
- Descrição: Separar itens de listas por vírgula externa.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Separar itens de listas por vírgula externa.
- Positivos: core: formas equivalentes e metadados. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-106 — §6.3

- Trecho: “agrupamentos internos mantêm sua função musical”.
- Descrição: Preservar agrupamentos internos em listas S.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Preservar agrupamentos internos em listas S.
- Positivos: core: formas equivalentes e metadados. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-107 — §6.3

- Trecho: “quebras de linha dentro de agrupamentos balanceados”.
- Descrição: Continuar lista aberta em quebra dentro de agrupamento.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Continuar lista aberta em quebra dentro de agrupamento.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-108 — §6.3

- Trecho: “imediatamente após vírgula são continuação”.
- Descrição: Continuar lista aberta em quebra após vírgula.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Continuar lista aberta em quebra após vírgula.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-109 — §6.3

- Trecho: “distribuir livremente o texto em uma ou várias linhas”.
- Descrição: Aceitar listas fechadas em múltiplas linhas.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Aceitar listas fechadas em múltiplas linhas.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-110 — §6.3

- Trecho: “Não é necessária linha em branco entre cabeçalho e corpo”.
- Descrição: Não exigir linha em branco antes do corpo.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Não exigir linha em branco antes do corpo.
- Positivos: core: formas equivalentes e metadados. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-111 — §6.3

- Trecho: “Não se admite uma lista aberta sem limite inequívoco”.
- Descrição: Rejeitar lista aberta sem terminador inequívoco.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Rejeitar lista aberta sem terminador inequívoco.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-112 — §6.3

- Trecho: “Dois-pontos não autorizam separar componentes arbitrários de um evento”.
- Descrição: Rejeitar dois-pontos dentro de evento tonal.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Rejeitar dois-pontos dentro de evento tonal.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-113 — §6.4

- Trecho: “podem aparecer antes, depois ou entre expressões completas”.
- Descrição: Aceitar declarações globais antes, depois e entre expressões externas.
- Pré-condições: Documento com declarações globais.
- Esperado: Aceitar declarações globais antes, depois e entre expressões externas.
- Positivos: core: formas equivalentes e metadados. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-114 — §6.4

- Trecho: “Não se admitem declarações globais dentro de blocos musicais ou listas S”.
- Descrição: Rejeitar declaração global dentro de bloco musical.
- Pré-condições: Documento com declarações globais.
- Esperado: Rejeitar declaração global dentro de bloco musical.
- Positivos: —. Negativos: core: erros explícitos. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-115 — §6.4

- Trecho: “Não se admitem declarações globais dentro de blocos musicais ou listas S”.
- Descrição: Rejeitar declaração global dentro de item S.
- Pré-condições: Documento com declarações globais.
- Esperado: Rejeitar declaração global dentro de item S.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-116 — §6.4

- Trecho: “nem entre um modificador e seu objeto”.
- Descrição: Rejeitar declaração entre modificador e objeto.
- Pré-condições: Documento com declarações globais.
- Esperado: Rejeitar declaração entre modificador e objeto.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-117 — §6.4

- Trecho: “mantém a ordem relativa das expressões musicais”.
- Descrição: Preservar a ordem relativa das expressões externas.
- Pré-condições: Documento com declarações globais.
- Esperado: Preservar a ordem relativa das expressões externas.
- Positivos: conformance: posições, domínios, lista e pontuação equivalentes. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-118 — §6.4

- Trecho: “Referências i, x e s podem anteceder as respectivas definições”.
- Descrição: Aceitar i/x/s antes de suas definições.
- Pré-condições: Documento com declarações globais.
- Esperado: Aceitar i/x/s antes de suas definições.
- Positivos: SEM-04, selectors: índices implícitos são resolvidos depois das declarações. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-119 — §6.4

- Trecho: “desde que não haja ciclos diretos ou indiretos”.
- Descrição: Rejeitar ciclos diretos e indiretos de referências S.
- Pré-condições: Documento com declarações globais.
- Esperado: Rejeitar ciclos diretos e indiretos de referências S.
- Positivos: —. Negativos: SYN-03. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-120 — §6.4

- Trecho: “nem índices inexistentes”.
- Descrição: Rejeitar índice S inexistente.
- Pré-condições: Documento com declarações globais.
- Esperado: Rejeitar índice S inexistente.
- Positivos: —. Negativos: core: erros explícitos. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-121 — §6.4

- Trecho: “ordem dos itens dentro de cada lista permanece significativa”.
- Descrição: Preservar ordem dos itens indexados de listas.
- Pré-condições: Documento com declarações globais.
- Esperado: Preservar ordem dos itens indexados de listas.
- Positivos: —. Negativos: core: erros explícitos. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-122 — §6.4

- Trecho: “Declarações não possuem duração”.
- Descrição: Não atribuir duração às declarações.
- Pré-condições: Documento com declarações globais.
- Esperado: Não atribuir duração às declarações.
- Positivos: conformance: posições, domínios, lista e pontuação equivalentes. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-123 — §6.4

- Trecho: “Declarações não possuem duração e não interrompem a sequência musical”.
- Descrição: Não interromper sequência musical por declarações.
- Pré-condições: Documento com declarações globais.
- Esperado: Não interromper sequência musical por declarações.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-124 — §6.4

- Trecho: “declarações repetidas da mesma família só são aceitas quando semanticamente idênticas”.
- Descrição: Aceitar declarações redundantes semanticamente idênticas.
- Pré-condições: Documento com declarações globais.
- Esperado: Aceitar declarações redundantes semanticamente idênticas.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-125 — §6.4

- Trecho: “declarações repetidas da mesma família só são aceitas quando semanticamente idênticas”.
- Descrição: Rejeitar declarações globais conflitantes.
- Pré-condições: Documento com declarações globais.
- Esperado: Rejeitar declarações globais conflitantes.
- Positivos: —. Negativos: SYN-03. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-126 — §6.4

- Trecho: “não concatenar listas nem redefinir índices implicitamente”.
- Descrição: Não concatenar declarações repetidas de lista.
- Pré-condições: Documento com declarações globais.
- Esperado: Não concatenar declarações repetidas de lista.
- Positivos: —. Negativos: core: erros explícitos. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-127 — §7

- Trecho: “I/i define/invoca intenção”.
- Descrição: Associar i a item da lista de intenção I.
- Pré-condições: Listas e referências declaradas.
- Esperado: Associar i a item da lista de intenção I.
- Positivos: TEC-02. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-128 — §7

- Trecho: “X/x define/invoca expressão”.
- Descrição: Associar x a item da lista de expressão X.
- Pré-condições: Listas e referências declaradas.
- Esperado: Associar x a item da lista de expressão X.
- Positivos: selectors: índices implícitos são resolvidos depois das declarações. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-129 — §7

- Trecho: “S/s define/invoca expressões musicais reutilizáveis”.
- Descrição: Resolver s como referência musical a item S.
- Pré-condições: Listas e referências declaradas.
- Esperado: Resolver s como referência musical a item S.
- Positivos: SEM-04. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-130 — §7

- Trecho: “Índices iniciam em 1”.
- Descrição: Indexar listas a partir de 1.
- Pré-condições: Listas e referências declaradas.
- Esperado: Indexar listas a partir de 1.
- Positivos: TEC-01. Negativos: selectors: índices inválidos, caixa e seletores sem objeto tonal. Fronteira: selectors: índices inválidos, caixa e seletores sem objeto tonal.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-131 — §7

- Trecho: “modificadores de estruturas musicais tonais, sem duração própria”.
- Descrição: Não atribuir duração própria aos seletores I/X.
- Pré-condições: Listas e referências declaradas.
- Esperado: Não atribuir duração própria aos seletores I/X.
- Positivos: TEC-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-132 — §7

- Trecho: “exigem objeto tonal de aplicação”.
- Descrição: Rejeitar modificador I/X sem objeto tonal.
- Pré-condições: Listas e referências declaradas.
- Esperado: Rejeitar modificador I/X sem objeto tonal.
- Positivos: —. Negativos: selectors: índices inválidos, caixa e seletores sem objeto tonal. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-133 — §7

- Trecho: “ciclos diretos ou indiretos e índices inexistentes são rejeitados”.
- Descrição: Rejeitar ciclos e referências S inexistentes.
- Pré-condições: Listas e referências declaradas.
- Esperado: Rejeitar ciclos e referências S inexistentes.
- Positivos: —. Negativos: SYN-03, core: erros explícitos. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-134 — §7

- Trecho: “Não há execução arbitrária de código”.
- Descrição: Não executar código arbitrário presente na fonte.
- Pré-condições: Listas e referências declaradas.
- Esperado: Não executar código arbitrário presente na fonte.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-135 — §9

- Trecho: “duração verificável e referências resolvíveis”.
- Descrição: Oferecer resolução temporal verificável.
- Pré-condições: Implementação ou resolução de composição.
- Esperado: Oferecer resolução temporal verificável.
- Positivos: SEM-03. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-136 — §9

- Trecho: “Implementadores devem declarar capacidades”.
- Descrição: Declarar capacidades da implementação.
- Pré-condições: Implementação ou resolução de composição.
- Esperado: Declarar capacidades da implementação.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-137 — §9

- Trecho: “não silenciar incompatibilidades”.
- Descrição: Explicitar incompatibilidades de implementação.
- Pré-condições: Implementação ou resolução de composição.
- Esperado: Explicitar incompatibilidades de implementação.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-138 — §Seletores

- Trecho: “I e X são listas independentes”.
- Descrição: Manter listas I e X independentes.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Manter listas I e X independentes.
- Positivos: selectors: seletores compactos e separados preservam famílias independentes. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-139 — §Seletores

- Trecho: “não possuem duração e vinculam-se ao objeto tonal subsequente”.
- Descrição: Vincular seletor ao objeto tonal subsequente.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Vincular seletor ao objeto tonal subsequente.
- Positivos: TEC-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-140 — §Seletores

- Trecho: “ix1”.
- Descrição: Expandir ixN para iN e xN.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Expandir ixN para iN e xN.
- Positivos: TEC-01, selectors: seletores compactos e separados preservam famílias independentes. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-141 — §Seletores

- Trecho: “i1x2”.
- Descrição: Aceitar seletores contíguos iNxM.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Aceitar seletores contíguos iNxM.
- Positivos: selectors: seletores compactos e separados preservam famílias independentes. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-142 — §Seletores

- Trecho: “x2i1”.
- Descrição: Aceitar seletores contíguos xMiN.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Aceitar seletores contíguos xMiN.
- Positivos: selectors: seletores compactos e separados preservam famílias independentes. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-143 — §Seletores

- Trecho: “Cada índice positivo deve existir na lista correspondente”.
- Descrição: Rejeitar índice positivo inexistente em I/X.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Rejeitar índice positivo inexistente em I/X.
- Positivos: —. Negativos: selectors: índices inválidos, caixa e seletores sem objeto tonal. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-144 — §Seletores

- Trecho: “seletores contraditórios da mesma família no mesmo prefixo são rejeitados”.
- Descrição: Rejeitar seletores contraditórios da mesma família.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Rejeitar seletores contraditórios da mesma família.
- Positivos: —. Negativos: TEC-04. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-145 — §Seletores

- Trecho: “redundâncias semanticamente idênticas são admitidas”.
- Descrição: Aceitar seletores redundantes equivalentes.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Aceitar seletores redundantes equivalentes.
- Positivos: selectors: redundâncias equivalentes são aceitas e contradições rejeitadas. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-146 — §Seletores

- Trecho: “somente quando a lista correspondente possui exatamente um item”.
- Descrição: Resolver i/x implícito como 1 apenas em lista unitária.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Resolver i/x implícito como 1 apenas em lista unitária.
- Positivos: TEC-02. Negativos: selectors: índices implícitos são resolvidos depois das declarações. Fronteira: selectors: índices implícitos são resolvidos depois das declarações.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-147 — §Seletores

- Trecho: “somente quando ambas possuem exatamente um item”.
- Descrição: Resolver ix implícito apenas quando ambas as listas são unitárias.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Resolver ix implícito apenas quando ambas as listas são unitárias.
- Positivos: selectors: índices implícitos são resolvidos depois das declarações. Negativos: selectors: índices implícitos são resolvidos depois das declarações. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-148 — §Seletores

- Trecho: “não como item de I/X”.
- Descrição: Interpretar índice zero como ausência explícita.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Interpretar índice zero como ausência explícita.
- Positivos: TEC-03. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-149 — §Seletores

- Trecho: “interrompem somente a herança de sua própria família”.
- Descrição: Suprimir intenção sem suprimir expressão.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Suprimir intenção sem suprimir expressão.
- Positivos: selectors: supressão individual e restauração do contexto superior. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-150 — §Seletores

- Trecho: “interrompem somente a herança de sua própria família”.
- Descrição: Suprimir expressão sem suprimir intenção.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Suprimir expressão sem suprimir intenção.
- Positivos: selectors: supressão individual e restauração do contexto superior. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-151 — §Seletores

- Trecho: “inclusive se a lista correspondente estiver ausente”.
- Descrição: Aceitar supressão zero sem lista correspondente.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Aceitar supressão zero sem lista correspondente.
- Positivos: selectors: supressão individual e restauração do contexto superior. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-152 — §Seletores

- Trecho: “Uma seleção positiva interna pode restabelecer o atributo”.
- Descrição: Permitir seleção interna restabelecer atributo suprimido.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Permitir seleção interna restabelecer atributo suprimido.
- Positivos: selectors: supressão individual e restauração do contexto superior. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-153 — §Seletores

- Trecho: “ao sair do objeto, o contexto exterior é restaurado”.
- Descrição: Restaurar contexto de cada família ao sair do objeto.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Restaurar contexto de cada família ao sair do objeto.
- Positivos: selectors: supressão individual e restauração do contexto superior. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-154 — §Seletores

- Trecho: “não altera altura, duração, domínio temporal ou outros atributos”.
- Descrição: Não alterar altura por supressão I/X.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Não alterar altura por supressão I/X.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-155 — §Seletores

- Trecho: “não altera altura, duração, domínio temporal ou outros atributos”.
- Descrição: Não alterar duração ou domínio por supressão I/X.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Não alterar duração ou domínio por supressão I/X.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-156 — §Seletores

- Trecho: “zero continua inválido como temporizador, índice S ou quantidade de repetição”.
- Descrição: Rejeitar zero como temporizador, índice S e repetição.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Rejeitar zero como temporizador, índice S e repetição.
- Positivos: —. Negativos: selectors: índices inválidos, caixa e seletores sem objeto tonal. Fronteira: selectors: índices inválidos, caixa e seletores sem objeto tonal.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-157 — §Seletores

- Trecho: “sem vazamento entre irmãos”.
- Descrição: Evitar vazamento de seletores entre ramos irmãos.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Evitar vazamento de seletores entre ramos irmãos.
- Positivos: selectors: supressão individual e restauração do contexto superior. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-158 — §Seletores

- Trecho: “deve preservar supressões explícitas e a fonte autoral”.
- Descrição: Preservar supressão explícita na normalização sintática.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Preservar supressão explícita na normalização sintática.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-159 — §Seletores

- Trecho: “deve preservar supressões explícitas e a fonte autoral”.
- Descrição: Preservar fonte autoral na normalização sintática.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Preservar fonte autoral na normalização sintática.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-160 — §6.1

- Trecho: “inclua 60/B no conjunto de valores antes de determinar a MDUM”.
- Descrição: Incluir pulsação ao determinar MDUM quando alinhamento métrico for exigido.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Incluir pulsação ao determinar MDUM quando alinhamento métrico for exigido.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-161 — §6.1

- Trecho: “P'_N=b×P_N”.
- Descrição: Refinar frequência normalizada pelo denominador da razão com BPM para alinhar pulsação.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Refinar frequência normalizada pelo denominador da razão com BPM para alinhar pulsação.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-162 — §6.1

- Trecho: “A magnitude de R normalizado é P'_N/B”.
- Descrição: Calcular razão normalizada pela frequência normalizada dividida por BPM.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Calcular razão normalizada pela frequência normalizada dividida por BPM.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-163 — §6.1

- Trecho: “o sinal é positivo”.
- Descrição: Atribuir sinal positivo à razão normalizada.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Atribuir sinal positivo à razão normalizada.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-164 — §6.1

- Trecho: “Preserve posições, durações, ataques e atributos relevantes”.
- Descrição: Preservar atributos na conversão de grade temporal.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Preservar atributos na conversão de grade temporal.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-165 — §6.1

- Trecho: “Uma grade mais fina também é válida”.
- Descrição: Admitir grade temporal mais fina que a maior unidade comum.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Admitir grade temporal mais fina que a maior unidade comum.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-166 — §6.1

- Trecho: “a magnitude é dedutível, mas não o domínio global”.
- Descrição: Deduzir magnitude da razão de BPM e UPM sem inferir sinal global.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Deduzir magnitude da razão de BPM e UPM sem inferir sinal global.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-167 — §6.1

- Trecho: “D(+r)=D(-1) quando r é inteiro”.
- Descrição: Preservar equivalência temporal entre +r e -1 quando r é inteiro.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Preservar equivalência temporal entre +r e -1 quando r é inteiro.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-168 — §6.1

- Trecho: “se não inteiro, refinar a grade”.
- Descrição: Refinar grade quando conversão de divisor não resulta em multiplicador inteiro.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Refinar grade quando conversão de divisor não resulta em multiplicador inteiro.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-169 — §6.1

- Trecho: “só é possível se r/m for inteiro positivo”.
- Descrição: Restringir conversão inversa elementar a divisor inteiro positivo.
- Pré-condições: Referências e domínios temporais aplicáveis.
- Esperado: Restringir conversão inversa elementar a divisor inteiro positivo.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-170 — §6.3

- Trecho: “Não confundir ponto de figura pontuada”.
- Descrição: Distinguir ponto de figura de separador e decimal.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Distinguir ponto de figura de separador e decimal.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-171 — §6.3

- Trecho: “pontuação auxiliar não introduz operações algébricas”.
- Descrição: Não atribuir operações algébricas à pontuação auxiliar.
- Pré-condições: Declaração ou unidade lexical.
- Esperado: Não atribuir operações algébricas à pontuação auxiliar.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-172 — §6.4

- Trecho: “nem entre um modificador e seu objeto ou dentro de uma unidade lexical”.
- Descrição: Rejeitar declaração global dentro de unidade lexical.
- Pré-condições: Documento com declarações globais.
- Esperado: Rejeitar declaração global dentro de unidade lexical.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-173 — §6.4

- Trecho: “não concatenar listas nem redefinir índices implicitamente”.
- Descrição: Não redefinir índices implicitamente em declarações repetidas.
- Pré-condições: Documento com declarações globais.
- Esperado: Não redefinir índices implicitamente em declarações repetidas.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Criar casos objetivos positivos, negativos e de fronteira aplicáveis.
- Implementação conhecida: Não demonstrada pelos testes inventariados.
- Homologação: **UNTESTED**.

### NR-174 — §7

- Trecho: “S pode representar acordes, sequências, paralelismo e repetições”.
- Descrição: Permitir acordes, sequências, paralelos e repetições como itens S.
- Pré-condições: Listas e referências declaradas.
- Esperado: Permitir acordes, sequências, paralelos e repetições como itens S.
- Positivos: conformance: acorde, paralelo, repetição, referências e seletores. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-175 — §Seletores

- Trecho: “ausência de seletor mantém o contexto herdado”.
- Descrição: Herdar contexto por família quando não houver seletor local.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Herdar contexto por família quando não houver seletor local.
- Positivos: selectors: supressão individual e restauração do contexto superior. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-176 — §Seletores

- Trecho: “Modificadores, inclusive seletores zero, exigem objeto tonal”.
- Descrição: Rejeitar modificadores em blocos sem tons.
- Pré-condições: Objeto tonal com seletores I/X.
- Esperado: Rejeitar modificadores em blocos sem tons.
- Positivos: —. Negativos: selectors: índices inválidos, caixa e seletores sem objeto tonal. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-177 — §Metadados

- Trecho: “Não constituem dependências para a validade ou resolução algébrica”.
- Descrição: Não exigir metadados instrumentais para validade da composição.
- Pré-condições: Composição e contexto de apresentação/intercâmbio.
- Esperado: Não exigir metadados instrumentais para validade da composição.
- Positivos: LEX-01. Negativos: —. Fronteira: —.
- Lacuna: Cobrir variantes, limites e combinações; o teste associado demonstra apenas os casos citados.
- Implementação conhecida: Exercitada nos casos citados; conformidade geral não estabelecida.
- Homologação: **PARTIAL**.

### NR-178 — §Metadados

- Trecho: “R_res(N,M) = R_res(N)”.
- Descrição: Preservar resolução musical ao alterar metadados instrumentais.
- Pré-condições: Composição e contexto de apresentação/intercâmbio.
- Esperado: Preservar resolução musical ao alterar metadados instrumentais.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Formato e interface de associação/intercâmbio de metadados não foram especificados ou disponibilizados.
- Implementação conhecida: Sem mecanismo disponível para validação completa.
- Homologação: **BLOCKED**.

### NR-179 — §Metadados

- Trecho: “A clave não transpõe as alturas explícitas”.
- Descrição: Não transpor altura por mudança de clave.
- Pré-condições: Composição e contexto de apresentação/intercâmbio.
- Esperado: Não transpor altura por mudança de clave.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Formato e interface de associação/intercâmbio de metadados não foram especificados ou disponibilizados.
- Implementação conhecida: Sem mecanismo disponível para validação completa.
- Homologação: **BLOCKED**.

### NR-180 — §Metadados

- Trecho: “afinação instrumental não redefine a referência acústica das alturas”.
- Descrição: Não redefinir referência acústica por afinação instrumental.
- Pré-condições: Composição e contexto de apresentação/intercâmbio.
- Esperado: Não redefinir referência acústica por afinação instrumental.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Formato e interface de associação/intercâmbio de metadados não foram especificados ou disponibilizados.
- Implementação conhecida: Sem mecanismo disponível para validação completa.
- Homologação: **BLOCKED**.

### NR-181 — §Metadados

- Trecho: “Incompatibilidades instrumentais devem ser sinalizadas pelo adaptador”.
- Descrição: Sinalizar incompatibilidade instrumental no adaptador.
- Pré-condições: Composição e contexto de apresentação/intercâmbio.
- Esperado: Sinalizar incompatibilidade instrumental no adaptador.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Formato e interface de associação/intercâmbio de metadados não foram especificados ou disponibilizados.
- Implementação conhecida: Sem mecanismo disponível para validação completa.
- Homologação: **BLOCKED**.

### NR-182 — §Metadados

- Trecho: “sem alterar silenciosamente a música”.
- Descrição: Não alterar música silenciosamente por incompatibilidade instrumental.
- Pré-condições: Composição e contexto de apresentação/intercâmbio.
- Esperado: Não alterar música silenciosamente por incompatibilidade instrumental.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Formato e interface de associação/intercâmbio de metadados não foram especificados ou disponibilizados.
- Implementação conhecida: Sem mecanismo disponível para validação completa.
- Homologação: **BLOCKED**.

### NR-183 — §Metadados

- Trecho: “devem ser preservados quando possível no intercâmbio”.
- Descrição: Preservar metadados possíveis no intercâmbio.
- Pré-condições: Composição e contexto de apresentação/intercâmbio.
- Esperado: Preservar metadados possíveis no intercâmbio.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Formato e interface de associação/intercâmbio de metadados não foram especificados ou disponibilizados.
- Implementação conhecida: Sem mecanismo disponível para validação completa.
- Homologação: **BLOCKED**.

### NR-184 — §Metadados

- Trecho: “perdas ou incompatibilidades devem ser explicitadas”.
- Descrição: Explicitar perdas de metadados no intercâmbio.
- Pré-condições: Composição e contexto de apresentação/intercâmbio.
- Esperado: Explicitar perdas de metadados no intercâmbio.
- Positivos: —. Negativos: —. Fronteira: —.
- Lacuna: Formato e interface de associação/intercâmbio de metadados não foram especificados ou disponibilizados.
- Implementação conhecida: Sem mecanismo disponível para validação completa.
- Homologação: **BLOCKED**.

## Fora do denominador normativo

- Distinção enarmônica para edição de partituras: aberta (§1).
- Multiplicidade de vozes, duplicações e atributos individuais de acorde: abertas (§2).
- Catálogo de efeitos e M/m: não aprovado; r/v são exemplos experimentais (§8).
- Afinação, mudanças locais de andamento e fechamento de compassos: regras em aberto (§6 e §6.4).
- Gramática de texto livre e escapes: aberta (§6.3).
- Associação e intercâmbio de metadados: formato em estudo; o princípio de independência permanece normativo.
- Timbre e síntese idêntica em motores: não são exigidos (§9).
- Exemplos ilustram regras mas não criam requisitos adicionais; forma canônica parentetizada é candidata, não obrigação (§6.3).

## Contradições e objetividade

Nenhuma contradição formal foi comprovada nesta análise. A equivalência R_res(N,M)=R_res(N) é testável em princípio, mas a associação de metadados não tem formato normativo nem interface disponível; não se pode fornecer um teste textual completo sem inventar sintaxe. “Não silenciar incompatibilidades” e “quando possível” precisam de critérios de aceitação de capacidade e canal, não de alteração da regra. Os limites numéricos são abertos: rejeição por limite declarado não é automaticamente defeito. A seção §8 não contém catálogo normativo de efeitos. A descrição e a suficiência deste inventário requerem revisão independente.
