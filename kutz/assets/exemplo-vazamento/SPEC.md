# SPEC: O Vazamento

GOAL: ao fim, a pessoa escolhe um dos sete hábitos e sente que dá para encher de novo, gota a gota.

OUTPUT: HyperFrames, 1920x1080, 30 fps, estilo kutz.

TIME: 521,25 s = 15.638 quadros. A voz é o relógio. Voz 1 em 0 s, voz 2 em 186,0865 s, voz 3 em 349,3159 s. Sem música enquanto não houver login no catálogo.

## O dado único
`Filme.estado(T)` em `assets/personagens.js` guarda nível do líquido e estado de cada rachadura. Toda cena lê dali, para o nível nunca discordar entre planos.

| Hábito | Racha em | Solda em | Nível depois |
|---|---|---|---|
| 1 Desculpa | 107,83 | 126,10 | 0,80 |
| 2 Comparar | 168,00 | 180,18 | 0,68 |
| 3 Sim | 199,00 | 232,65 | 0,56 |
| 4 Voz | 252,00 | 286,34 | 0,45 |
| 5 Promessas | 309,00 | 345,61 | 0,34 |
| 6 Evitar | 373,00 | 395,40 | 0,24 |
| 7 Aprovação | 431,00 | 442,33 | 0,12 |

Enche a partir de 488,42 s até 0,92 em 521 s.

## LOOK
- Paletas de `references/estilo.md` da skill kutz, uma por capítulo: noite violeta, ciano limpo e azul para lilás, pétala magenta, caverna quente e selva dourada, pântano ácido, rosto na penumbra, sol e ferrugem, selva sombria, violeta profundo, galeria, selva dourada.
- **Dourado é reservado:** `#ffd21f #ff9a12 #e8601a` com brilho `#fff4a0` só no líquido, nas gotas, nos fios de solda e na luz de solução.
- Texto: Montserrat 700, branco, sem caixa. 96 a 128 px. Mancha no tom escuro do mundo. Atrás do ator.
- Número de hábito: 300 px, entra na palavra "número".
- Camadas: fundo, texto, luz em `screen` num svg próprio, atores, moldura desfocada de 5 a 9 px.

## OBJECTS
- **Bichinho:** frasco redondo de vidro com rolha, líquido dourado por dentro, olhos grandes, braços e pernas azuis. Sete rachaduras em lugares fixos.
- **Os outros:** frascos altos ou largos, cada um com líquido de outra cor.
- **Cérebro:** rosa, de óculos, com prancheta. Vive no mundo azul para lilás.
- O que aparece em cada plano está em `roteiro/cenas.py`.

## MOTION
- Chegada `expo.out` ou `power4.out`. Personagem `back.out(2)`. Câmera `power1.inOut`, avanço de 3 a 8% por plano. Saída `power2.in`.
- Planos de 3 a 12 s. Algo novo a cada 2 a 4 s, sempre preso a uma palavra da voz.
- Humor sempre por transição de 0,22 s; piscadas e respiração por personagem.
- Rig como função pura do tempo absoluto do filme. Aleatório só com semente.

## SHOTS
Tabela completa em `roteiro/cenas.py`: 53 cenas em 11 capítulos. Passagem entre capítulos: a gota cresce e cobre a tela de ouro; a cena seguinte abre um buraco no mesmo ouro.

## BANNED
Vazio escuro com coisas pequenas no meio; três cards em fileira; texto repetindo a frase inteira da voz; bullets; ícones em círculos; texto com caixa; preto; crossfade entre mundos; logotipo no canto; quadro parado por mais de 4 s; todo plano entrando igual, fora a passagem de capítulo.

## QA
Em cada capítulo: quadro cheio em cada cena, nível coerente com a tabela, rachaduras nos lugares certos. Áudio: voz inteira, hits nos tempos, -16 a -14 LUFS, sem clipping.
