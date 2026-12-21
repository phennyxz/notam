# NOTAL — laboratório experimental do Scripton

Este repositório, historicamente chamado `notam`, abriga exclusivamente o desenvolvimento, os testes e os relatórios do NOTAL.

**A linguagem NOTAM foi renomeada para Scripton e sua especificação única foi migrada para [phennyxz/scripton](https://github.com/phennyxz/scripton/blob/main/README.md).** Esse documento é a autoridade normativa. Aceitação, rejeição ou comportamento acústico do NOTAL não determina a validade de uma expressão Scripton.

## Aplicação

- [NOTAL: execução, recursos e limites](notal/README.md)
- [PR #2: homologação alpha em andamento](https://github.com/phennyxz/notam/pull/2) — não implica aprovação nem merge.

O código, testes, API e relatórios históricos continuam neste repositório; nomes internos `parseNotam`, extensão `.notam` e demais identificadores legados são preservados como aliases de compatibilidade; a implementação histórica não é mais utilizada.

## Histórico

- [Documentação anterior em main (17/12/2026)](https://github.com/phennyxz/notam/tree/7bc54ff0883535e28d8c29271374ea6c87227961/docs)
- [Documentação da revisão de homologação](https://github.com/phennyxz/notam/tree/73869eabfffc67e12f4520403ff6045069b9162b/docs)

As referências históricas em relatórios devem ser lidas no contexto do commit correspondente. As propostas anteriores não são fontes normativas concorrentes. A implementação permanece alpha, sem homologação integral.

## Intercâmbio STON

A fonte textual Scripton usa `.ston` (UTF-8 sem BOM). O painel NOTAL abre STON e aliases textuais legados `.scriptn`, `.scripton`, `.notam` e `.txt`; exporta `.ston`. `.pston` é um projeto SDP multitrilha do Saltim, não é fonte musical; não é tratado pelo parser como texto nem importado por este painel. A validade depende do interpretador e não do nome. A projeção visual continua experimental e pode não contemplar todo o Scripton vigente.


O NOTAL usa exclusivamente a distribuição oficial vigente de Scripton.js, verificada contra o [repositório Scripton](https://github.com/phennyxz/scripton). Consulte [a integração e as restrições](notal/README.md#motor-scripton-obrigatório). Não há parser legado como alternativa.
