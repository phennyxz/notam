# Polimorfismo e ambiguidades

A gramática publicada se declara incompleta e não normativa. A especificação estabelece maiúsculas significativas, resolução contextual de declarações, `s` como referência, `p` como pausa, letras cromáticas, sinais absolutos e listas `I/X/S`. LEX-01/02, SYN-01/03, SEM-02/04 e TEC-01–04 cobrem amostras, não demonstram ausência de ambiguidades.

Uma fronteira que exige análise contextual é a forma aberta de S iniciada por parênteses: `S (1c4),1d4;` pode começar pelo primeiro bloco musical; parênteses também delimitam uma lista fechada. A documentação exige diferenciar pelo contexto e pelos limites, sem escolher silenciosamente quando houver interpretações distintas. Não foi demonstrado um contraexemplo com duas interpretações normativas válidas: não classificamos este exemplo como ambiguidade comprovada.

`T:` e `t...` não são sintaxe normativa: não há fundamento para atribuir-lhes significados ou declarar colisões. A distinção enarmônica, texto livre e escapes permanecem em aberto. Seletores compactos e zero têm significado definido, mas falham na implementação (TEC-01–03); seletores contraditórios são indevidamente aceitos (TEC-04).
