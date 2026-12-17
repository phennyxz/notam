# Casos de conformidade propostos

Não executados: ainda não existe interpretador de referência. Durações em unidades fundamentais.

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
| `(1c4 2e4)^3` | nove unidades |
| `1c4^4` | quatro ataques, 4 |
| `4c4` | um evento sustentado, 4 |
| `4(c d e)4` | 12 unidades; uma pulsação quando DIV:12 |

Exemplo de referência (28 unidades; 3,5 segundos a 120 BPM e DIV:4):
```text
BPM:120;
DIV:4;
I:ataque,intenso;
X:alegre,eufórico;
S:4(gfa)4,4(ae)4;

i2 x1 4e4 s1 s2 8f4 8g4
```

Casos negativos propostos: 1/3e4 e 0.5e4 (durações não inteiras), 0e4 (duração zero), e4 fora de herança (duração ausente), 1e fora de herança (oitava ausente), 1p4 (oitava em pausa explícita), s0 ou referência inexistente, S com referência circular, bloco não fechado, repetição negativa. As regras definitivas de diagnóstico e limites de expansão serão elaboradas antes da implementação.

## Base temporal

| Cabeçalho | Resultado esperado |
|---|---|
| `UPM:480;` | MDUM=1/8 s |
| `MDUM:0.125;` | UPM=480 |
| `BPM:120; DIV:4;` | UPM=480, MDUM=1/8 s |
| `UPM:480; MDUM:0.125; BPM:120; DIV:4;` | consistente |
| `BPM:120; DIV:4; UPM:240;` | inconsistente |
| `DIV:4;` | base insuficiente |
| `BPM:120; DIV:1;` | MDUM=1/2 s |
| `UPM:720; MDUM:1/12;` | consistente, sem arredondamento |
| `UPM:0;` | inválido |

A política preliminar exige explicitar DIV:1 quando se pretende usar a pulsação como base de uma declaração BPM. Casos ainda não executados.
