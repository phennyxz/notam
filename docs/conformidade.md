# Casos de conformidade propostos

Não executados: ainda não existe interpretador de referência. Durações em unidades da UTR, com domínio multiplicativo nos exemplos iniciais, salvo indicação contrária.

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
T:+;
I:ataque,intenso;
X:alegre,eufórico;
S:4(gfa)4,4(ae)4;

i2 x1 4e4 s1 s2 8f4 8g4
```

Casos negativos propostos: 1/3e4 e 0.5e4 (temporizadores escritos não inteiros), 0e4 (duração zero), e4 fora de herança (duração ausente), 1e fora de herança (oitava ausente), 1p4 (oitava em pausa explícita), s0 ou referência inexistente, S com referência circular, bloco não fechado, repetição negativa. As regras definitivas de diagnóstico e limites de expansão serão elaboradas antes da implementação.

## Referência temporal

| Cabeçalho | Resultado esperado |
|---|---|
| `UPM:480;` | UTR=1/8 s |
| `UTR:0.125;` | UPM=480 |
| `BPM:120; DIV:4;` | UPM=480, UTR=1/8 s |
| `UPM:480; UTR:0.125; BPM:120; DIV:4;` | consistente |
| `BPM:120; DIV:4; UPM:240;` | inconsistente |
| `DIV:4;` | referência insuficiente |
| `BPM:120; DIV:1;` | UTR=1/2 s |
| `UPM:720; UTR:1/12;` | consistente, sem arredondamento |
| `UPM:0;` | inválido |

A política preliminar exige explicitar DIV:1 para uso da pulsação como referência quando apenas BPM é fornecido. A declaração direta UTR é sintaxe proposta.

## Dualidade temporal

Com UTR=1/2 s:

| Expressão | Duração nominal |
|---|---|
| `+4c4` | 2 s |
| `-4c4` | 1/8 s |
| `-1c4` e `+1c4` | 1/2 s cada |
| `-2c4 -2d4` | 1/2 s |
| `-3(c d e)4` | 1/2 s (três eventos) |
| `-(4c4 2d4 1e4)` | 7/8 s |
| `+(4c4 2d4 1e4)` | 7/2 s |
| `[-4c4 +2e4]` | 1 s |
| `(-3c4)^3` | 1/2 s (três ataques) |
| `-0c4`, `+0c4` | inválidos |

Com cabeçalho BPM:120; DIV:1; T:+;, a expressão `-(4c4 3d4 2e4) +(2f4)` normaliza para `3c4 4d4 6e4 24f4` sob UPM:1440; T:+;. Verificar posições, alturas, ataques e duração total 37/24 s, não apenas igualdade de duração.

Testes de escopo, restauração, sinais aninhados e domínio global devem ser consolidados após a definição da precedência. Nenhum caso foi executado.
