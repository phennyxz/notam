# Expressão na grade e comportamentos legados

A linha Expressão armazena descritores textuais independentes de Intenção. Uma expressão X projetada do NOTAM permanece texto, mesmo quando seu conteúdo coincide com o nome de uma técnica; não recebe realização acústica automática. A fonte NOTAM continua disponível separadamente da cópia de trabalho da grade.

Arquivos de grade existentes também podem conter eventos legados com `kind` e `intensity`: normal, legato, staccato, accent, crescendo, decrescendo, vibrato, tremolo e slide. Eles continuam carregáveis, editáveis e reproduzíveis conforme o comportamento anterior. São um mecanismo histórico da grade, não a definição semântica de X. O editor identifica esses eventos como técnica legada; novas expressões textuais não criam tais eventos.

A futura representação de técnicas musicais e instrumentais pertence à linha Code e depende de sintaxe e escopo formalizados. Esta alteração não define nem implementa t/T, migração automática de arquivos legados ou equivalência musical entre os efeitos legados e futuras técnicas.
