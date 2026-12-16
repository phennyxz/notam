# Casos de conformidade propostos

Não executados: ainda não existe interpretador de referência. Durações em tempos.

| Entrada | Resultado esperado |
|---|---|
| `1e4` | E4, 1 |
| `5p` | silêncio, 5 |
| `1ceg4` | C4 E4 G4 simultâneos, 1 |
| `1ceg3ce4` | C3 E3 G3 C4 E4 simultâneos, 1 |
| `1(c d e)4` | três eventos, 3 |
| `2(ceg)4` | acorde, 2 |
| `1(c d 2e f5)4` | C4 D4 E4 F5, 5 |
| `1(c p e)4` | C4 pausa E4, 3 |
| `[4c3 1(c d e f)4]` | paralelo, 4 |
| `[2c3 1eg4]` | paralelo de durações distintas, 2 |
| `(1c4 2e4)^3` | nove tempos |
| `1c4^4` | quatro ataques, 4 |
| `4c4` | um evento sustentado, 4 |
| `1/3(c d e)4` | 1 tempo exato (frações propostas) |

Exemplo de referência (28 tempos; 14 segundos a 120 BPM):
```text
BPM:120;
I:ataque,intenso;
X:alegre,eufórico;
S:4(gfa)4,4(ae)4;

i2 x1 4e4 s1 s2 8f4 8g4
```

Casos negativos propostos: 1/0e4 (denominador zero), 0e4 (duração zero), e4 fora de herança (duração ausente), 1e fora de herança (oitava ausente), 1p4 (oitava em pausa explícita), s0 ou referência inexistente, S com referência circular, bloco não fechado, repetição negativa. As regras definitivas de diagnóstico e limites de expansão serão elaboradas antes da implementação.
