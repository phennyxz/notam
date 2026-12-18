# NOTAL — alpha experimental

Ambiente independente de teste e validação do Scripton (antigo NOTAM). Base de interface adaptada do editor Capela, sem alterar o repositório de origem. A [especificação única do Scripton](https://github.com/phennyxz/scripton/blob/main/README.md) é a autoridade, não a aplicação.

## Executar

```sh
cd notal
npm install
npm test
npm run dev
npm run build
```

As três entradas principais são Code, Partitura e NOTAM integral. Quadratura e instrumento permanecem como ferramentas auxiliares. O painel NOTAM aceita a fonte autoral, valida declarações globais em qualquer posição externa, apresenta eventos e atributos resolvidos e toca as alturas e durações nominais diretamente pelo Web Audio. Permite abrir e salvar .notam. Não requer servidor de síntese.

A projeção para Code/Partitura é uma cópia de trabalho explícita. A grade herdada tem quatro passos por semínima, BPM inteiro entre 40 e 240, no máximo 128 passos e oito pistas. O importador rejeita durações que não cabem exatamente nessa grade. A projeção ainda não é bidirecional e pode acrescentar silêncio de preenchimento até quatro passos. Descritores X são preservados como texto na linha Expressão, sem atribuir automaticamente efeitos acústicos. O painel mantém a fonte e os descritores originais. A reprodução NOTAM usa timbre de teste e não interpreta I/X acusticamente.

O núcleo experimental em src/notam/core.js usa frações BigInt e resolve referências antecipadas, heranças, domínios, acordes, pausas, paralelos, repetições e MDUM. Limites de expansão são experimentais. O escopo I/X consolidado é exercitado pelos testes existentes; letras, mudanças locais e continuidade permanecem em estudo. Descritores livres e equivalência de declarações redundantes complexas não estão plenamente implementados. A figura métrica é exibida no painel; a partitura legada não implementa todos os compassos NOTAM. Não publicar como implementação conforme antes de validar os casos da especificação.

A compilação e a experiência no navegador precisam ser confirmadas. Os testes de núcleo são incluídos para execução local/CI.

## Evolução da especificação

A especificação agora prevê aglutinação de i/x, índices implícitos para listas unitárias e supressão explícita por zero. O núcleo alpha implementa essas formas e suas regras de supressão e restauração nos casos cobertos pelos testes de regressão; isso não representa homologação integral da linguagem. Consultar os casos de conformidade em https://github.com/phennyxz/scripton/blob/main/README.md.

## Extensão de técnicas e transições do Scripton

A especificação registra a decisão de usar chaves para transições, incluindo `tS{4(e g a)4}`. O núcleo experimental reconhece o perfil inicial t/T e transições monofônicas; a grade ainda não projeta essas estruturas e a realização sonora usa um perfil experimental explicitamente identificado; consulte [a decisão normativa em consolidação](https://github.com/phennyxz/scripton/blob/main/README.md). Não confundir exemplos candidatos com funcionalidades implementadas.


O painel NOTAM oferece 16 exemplos. O slide usa um perfil opcional de interpolação linear e sustentação final, uma escolha experimental do motor, não regra normativa; staccato, vibrato e tremolo também utilizam valores experimentais. A projeção para Code/Partitura rejeita técnicas/transições até que possa preservá-las. Veja [API e limites](../docs/notal-api.md).


Os nomes internos e a extensão `.notam` foram mantidos nesta migração documental. Alterações de conformidade, inclusive t0, exigem testes separados.
