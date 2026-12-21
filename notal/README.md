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

As três entradas principais são Code, Partitura e NOTAM integral. Quadratura e instrumento permanecem como ferramentas auxiliares. O painel NOTAM aceita a fonte autoral, valida declarações globais em qualquer posição externa, apresenta eventos e atributos resolvidos e toca as alturas e durações nominais diretamente pelo Web Audio. Permite abrir e salvar .ston. Não requer servidor de síntese.

A projeção para Code/Partitura é uma cópia de trabalho explícita. A grade herdada tem quatro passos por semínima, BPM inteiro entre 40 e 240, no máximo 128 passos e oito pistas. O importador rejeita durações que não cabem exatamente nessa grade. A projeção ainda não é bidirecional; pode acrescentar silêncio de preenchimento até quatro passos e não preserva todos os descritores livres. O painel mantém a fonte e os descritores originais. A reprodução NOTAM usa timbre de teste e não interpreta I/X acusticamente.

O núcleo histórico foi substituído pela fachada oficial do Scripton. Os nomes internos NOTAM são apenas aliases de interface; a gramática, diagnósticos, técnicas, relações e contextos são determinados pelo motor oficial. O painel usa somente alturas/durações nominais para reprodução; não garante interpretação acústica das técnicas, I/X ou U/u.

## Intercâmbio STON

A fonte textual Scripton usa `.ston` (UTF-8 sem BOM). O painel NOTAL abre STON e aliases textuais legados `.scriptn`, `.scripton`, `.notam` e `.txt`; exporta `.ston`. `.pston` é um projeto SDP multitrilha do Saltim, não é fonte musical; não é tratado pelo parser como texto nem importado por este painel. A validade depende do interpretador e não do nome. A projeção visual continua experimental e pode não contemplar todo o Scripton vigente.

## Motor Scripton obrigatório

A única implementação executável de referência vigente é [scripton.js 0.1.0-alpha.4](https://github.com/phennyxz/scripton/blob/main/RELEASE.md). O bundle e `engine-lock.json` são cópias exatas da distribuição oficial: não modificar nem utilizar parser legado/fallback para STON ou PSTON. O CI faz checkout da referência `main` do Scripton e verifica SHA-256, lock e todos os exemplos válidos/inválidos através de `tools/verify-engine.mjs`; não permite build homologado com motor divergente. Atualizações devem passar primeiro pela regressão rigorosa do Scripton e ser sincronizadas aqui. A execução local/offline utiliza a cópia verificada, não baixa código em tempo de uso. Limitações de representação, edição ou síntese não definem a validade da linguagem.
