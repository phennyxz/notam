# Rastreabilidade parcial da especificação

Esta matriz relaciona famílias de requisitos, não cada requisito formal individual; não é cobertura integral. Resultados individuais estão em `NOTAL-TEST-REPORT.json`.

| Especificação v0.1 | Verificação | Limitação |
|---|---|---|
| §1 alfabeto e pausa | LEX-01–03, SEM-01 | Oitavas e símbolos inválidos não exaustivos |
| §2 acordes | SYN-01, CORP-02 | Duplicação e atributos individuais abertos |
| §3 blocos | SYN-01/02, TMP-08 | Aninhamento e vozes não exaustivos |
| §4 herança | SEM-01/02 | Não exaustiva |
| §5 repetição | SYN-01/02, TMP-4-60-4 | Escopos não exaustivos |
| §6 álgebra | SEM-02/03, TMP-*, ROB-04 | Precisão acústica não medida |
| §6.1 dualidade e normalização | SEM-02/03 | Referências e valores não exaustivos |
| §6.2 métrica | TMP-*, TMP-07 | Alterações locais não especificadas |
| §6.3 lexical e declarações | LEX-02, testes existentes | Listas e ambiguidades não exaustivas |
| §6.4 posição e conflitos | SYN-03, SEM-04, testes existentes | Permutações não exaustivas |
| §7 predefinições | SYN-03, SEM-04 | Referências complexas não exaustivas |
| §8 modificadores | TEC-05 | Catálogo não especificado |
| §9 conformidade | ROB-01–04 | Diagnósticos e fuzzing não abrangentes |
| Seletores I/X | TEC-01–04 | Quatro falhas; hierarquias não exaustivas |
| Metadados instrumentais | INT-03 | Sem formato de associação; bloqueado |

Cobertura de código não medida. Não extrapolar estes testes para requisitos não listados.
