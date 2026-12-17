# Catálogo de técnicas — proposta normativa pendente de aprovação

Catálogo de análise, não reserva tokens automaticamente. Os quatro significados com códigos aprovados para prosseguir são staccato, vibrato, tremolo e slide. A gramática revisada propõe aceitar nomes adicionais e nomes qualificados em T; sem um registro versionado que os defina, permanecem **opacos e semanticamente não resolvidos**, não adquirem efeito nem são descartados. Os demais itens da tabela são candidatos ou estruturas em estudo. Uma característica pode valer para instrumentos distintos, para um evento ou uma passagem, conforme sua definição posterior. Instrumento compatível e capacidade do motor são avaliações posteriores. O catálogo distingue duração nominal da realização sonora. A referência MusicXML distingue articulações, direções e indicações técnicas; por exemplo, usa [wedge](https://www.w3.org/2021/06/musicxml40/musicxml-reference/elements/wedge/) para evolução dinâmica e [technical](https://www.w3.org/2021/06/musicxml40/musicxml-reference/elements/technical/) para técnicas de execução. Essas categorias não impõem a sintaxe NOTAM.

Legenda: N nota; A acorde; S sequência; V voz; R relação entre eventos; C intervalo contínuo; P parametrizável; I dependente de instrumento/mecanismo; G musicalmente genérico; H altura realizada; D duração percebida; F intensidade; Ar articulação; T timbre/mecanismo. Letras indicam possibilidades, não obrigatoriedade nem compatibilidade universal.

| Técnica ou fenômeno | Classificação | Enquadramento candidato; efeito e duração nominal |
|---|---|---|
| Legato | N A S V R G P Ar D | Articulação/continuidade; não confundir com ligadura que une duração e ataque. Tempos sonoros dependem de contexto. |
| Staccato | N A S G P Ar D | Qualificador por evento `s`; duração notada preservada, separação sonora não fixada. |
| Staccatissimo | N A S G P Ar D | Articulação distinta; não presumir fração universal de staccato. |
| Tenuto | N A S G Ar D | Articulação; sem fixar ganho ou tempo sonoro universal. |
| Marcato | N A S G Ar F | Articulação/ênfase; não identificar automaticamente com accent. |
| Accent | N A G P Ar F | Acento musical; intensidade e timbre dependem de contexto. |
| Portato | N S G Ar D | Articulação composta; não substituir automaticamente por staccato+legato. |
| Vibrato | N A S V C G P H T | `v`; modulação de altura/timbre de realização; rate/depth opcionais, sem novos ataques notados. |
| Tremolo | N A S C G P T | `t`; subtipo e taxa abertos. Pode representar reiteração ou variação; não inventar ataques notados. |
| Trinado | N S G P H | Ornamento/alternância; alturas auxiliares e ritmo precisam de regra ou notação explícita; não expandir automaticamente. |
| Glissando | R S C G P H | Relação ou gesto contínuo/discreto; direção e pontos finais exigem alvo, distinguir de slide por contexto. |
| Portamento | R S C G P H | Relação entre alturas; transição e ataques não inferidos de glissando genérico. |
| Bend | N R C I P H | Alteração de altura realizada; intervalo/alvo pode ser necessário. Sem assumir cordas ou unidade não declarada. |
| Slide | R S C G P H T | `S` como relação entre notas explícitas; realização instrumental e curva em aberto. |
| Mordente | N G P H | Ornamento; nota auxiliar e duração podem ser contextuais, sem expansão implícita. |
| Grupeto | N G P H | Ornamento com direção e alturas; representação estrutural ou operador próprio depende de decisão. |
| Apogiatura | N R G P H D | Evento ornamental frequentemente requer representação temporal/ataque próprio; não reduzir a qualificação genérica. |
| Acciaccatura | N R G P H D | Evento ornamental; regra de tempo e ataque depende de prática; não fixar duração. |
| Hammer-on | R S I Ar T | Relação de execução em cordas trasteadas; alvo, direção e instrumento importam. |
| Pull-off | R S I Ar T | Relação de execução; não inferir de sequência descendente somente. |
| Pizzicato | N A S V I T | Modo de produção por pinçamento; persistência precisa escopo explícito. |
| Arco | N S V I T | Modo de produção; não atribuir direção de arco sem informação. |
| Palm mute | N A S I P T | Abafamento dependente de mecanismo; grau e compatibilidade não são universais. |
| Harmônicos | N A I P H T | Podem distinguir altura escrita, resultante e mecanismo; representação adicional necessária. |
| Slap | N A S I Ar T | Ataque/mecanismo dependente de instrumento; não inferir intensidade fixa. |
| Tapping | N R S I Ar T | Mecanismo específico; relações e dedos podem exigir metadados adicionais. |
| Rasgueado | A S I P Ar T | Gesto com múltiplos ataques possíveis; ordem e temporalidade exigem modelo próprio. |
| Flutter tongue | N S C I P T | Mecanismo de sopro/voz; efeito timbrístico não equivale automaticamente a tremolo. |
| Falsete | N S V I T | Registro/mecanismo vocal; extensão de voz, não propriedade de altura tonal. |
| Belting | N S V I T F | Produção vocal dependente de interpretação; não definir ganho ou técnica fisiológica por intensidade numérica. |
| Melisma | S V R G | Relação letra–múltiplas notas; depende de modelo de letra ainda não normativo, não apenas de t/T. |
| Glissando vocal | R S V C I P H | Caso de relação com mecanismo vocal; identidade musical pode ser glissando com metadado de instrumento. |
| Vibrato vocal | N S V C I P H T | Vibrato genérico com realização vocal; não exige novo símbolo tonal. |
| Sprechgesang | S V C I H T | Modo vocal entre fala e canto; notação de alturas e fronteiras precisa formalização própria. |
| Crescendo | S V C G P F | Direção dinâmica sobre intervalo; candidato a operador especializado, não confundir com intenção X. |
| Decrescendo | S V C G P F | Direção dinâmica sobre intervalo; destino e curva não presumidos. |
| Sforzando | N A G P F Ar | Acento dinâmico localizado; escala ou envelope sem padrão automático. |
| Progressão de intensidade | S V C G P F | Curva/dinâmica com parâmetros musicais; sintaxe própria em estudo. |

O mesmo termo pode descrever gesto, símbolo ou realização. Um slide em dois eventos não cria pontos intermediários na AST. A exposição de uma técnica ao usuário não demonstra que o motor consiga executá-la. Ornamentação com notas suplementares ou deslocamentos temporais não é reduzida à mesma regra algébrica de staccato; requer tratamento separado e aprovação.

## Revisão: perfis, combinação e extensão

Um registro de identidade técnica proposto associa nome estável, versão, natureza de alvo (evento, relação, intervalo ou outra), regras de compatibilidade e esquema próprio de parâmetros. Código convencional é apenas uma abreviação aprovada; `tN` aponta a uma instância declarada, não define novo significado. Perfis instrumentais podem especificar pré-condições adicionais e capacidade de realização, mas não alteram alturas nem duração do núcleo. A execução de perfil ausente é não resolvida; a aceitação sintática de nome não é aprovação musical.

`tSv(4c4 4d4)` dá vibrato às notas e slide à relação; `tvsS` acrescenta staccato às notas. A interação sonora é independente da validade do alvo. Para slide entre alturas iguais, propõe-se preservar dois ataques e relação de direção não determinada, sem substituir por vibrato. Slide de entrada/saída, acordes e vozes independentes exigem definição explícita de origem, destino ou pareamento; são limites do primeiro perfil, não impossibilidades musicais gerais.
