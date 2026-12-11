# Kit

Na skill, em `assets/kit/`; no projeto, copiado para `assets/` e `sound/`.

| Arquivo | Global | Conteúdo |
|---|---|---|
| `art.js` | `Art` | formas, luz, peças de personagem, atuação, efeitos, rig de formiga |
| `cena.js` | `Cena` | estrutura de filme longo (`references/filme-longo.md`) |
| `mundos.js` | `Mundos` | 12 mundos prontos; exigem `Cena` |
| `props.js` | `Props` | 40 objetos prontos; bastam `Art` e um `parent` |
| `kutz_som.py` | | efeitos e mixagem (`references/som.md`) |

Tudo desenha em SVG. `parent` é um `<g>` ou `<svg>`; `svg` é o `<svg>` raiz, onde ficam os gradientes. Todo `id` de gradiente ou recorte precisa ser único no filme inteiro, então prefixe com o id da cena.

## Básico
| Função | Uso |
|---|---|
| `el(tag, attrs, parent)` | cria elemento SVG |
| `rng(seed)` | gerador com semente, retorna `0..1` |
| `lin(svg, id, x1, y1, x2, y2, [[pos, cor, op?]...])` | gradiente linear; retorna `url(#id)` |
| `rad(svg, id, cx, cy, r, stops)` | gradiente radial |
| `lane([[t, v, ease?]...])` | pista: retorna função `t → valor`; o ease é o da chegada naquele ponto |

## Mundo
| Função | Uso |
|---|---|
| `bush(parent, x0, x1, y, r, cor, seed, altura?)` | fileira de bolhas com base cheia e pontas redondas; base baixa tira as pontas. Em janela ou quadro, use `scallops` ou um `clipPath` |
| `scallops(parent, [[x, y, r]...], cor)` | bolhas à mão |
| `blade(parent, x, y, h, inclina, largura, cor, rim, riscos)` | haste com faixa de luz e riscos |
| `leaf(parent, x, y, comp, larg, ang, cor, nervura?, rim?)` | folha com nervuras |
| `ticks(parent, n, [x0, y0, x1, y1], {color, len, width, opacity, angle}, seed)` | marquinhas |
| `stars(parent, n, box, cores, seed)` | estrelas, losangos e pontos com halo |
| `star4(parent, x, y, r, cor)` | estrela de 4 pontas |
| `coral(parent, x, y, len, ang, nivel, cor, seed, ponta?)` | coral, galho, árvore seca, raio, rachadura |
| `bubbles(parent, n, box, seed, cor?)` | bolhas ou poeira que sobem em laço; `.render(t, velocidade)` |
| `fish(parent, n, cx, cy, abertura, cores, seed)` | cardume, serve para pássaros ao longe; `.render(t, vx)` |
| `jelly(parent, svg, id, x, y, s, cor)` | água-viva com luz; `.render(t, x, y)` |
| `pill(parent, x, y, comp, larg, ang, cor, op?)` | pílula |
| `glow(parent, svg, id, x, y, r, {bloom, rings: [[raio, cor, op]...], core})` | luz em camadas; retorna `{g, b, core, rings}`. Passe `lz` como `parent` e `svg` |
| `crumb(parent, x, y, s)` | migalha facetada (exemplo de objeto com faces chapadas) |
| `rolo(parent, comprimento, desenha, horizontal?)` | faixa em laço para câmera que anda; `desenha(grupo, i)`; `.render(distancia)` |
| `integra(pistaDeVelocidade, t0, t)` | distância percorrida até `t`, sem depender do quadro anterior |

`Mundos`: `noite`, `ciano`, `cabeca`, `escritorio`, `teatro`, `aldeia`, `sala`, `penumbra`, `quarto`, `sombria`, `profundo`, `vale`, além das peças `ceu`, `camadas`, `piso`, `moldura`.

`Props`: `palavra`, `balao`, `caneca`, `fone`, `prancheta`, `visto`, `xis`, `carimbo`, `relogio`, `calendario`, `caixa`, `balanca`, `espelho`, `porta`, `ampulheta`, `livro`, `sofa`, `trofeu`, `urna`, `escudo`, `montanha`, `lapis`, `papel`, `monstro`, `megafone`, `chave`, `cabana`, `tijolo`, `janela`, `pista`, `cartao`, `coracao`, `moedaProva`, `telefoneMonstro`, `poca`, `oculos`, `envelope`, `mesa`, `regua`, `cama`, `cobertor`. Assinaturas em `props.js`.

## Personagem
| Função | Uso |
|---|---|
| `part(parent, svg, id, d, {fill, rim, rimX, rimY})` | parte do corpo com rim; desenhe sombra, faixas e marcas em `.detalhe`, que já recorta pela silhueta |
| `eye(parent, svg, id, x, y, R, {ring, socket, lid, brow, bloom, bloomOp})` | olho; `.set(olharX, olharY, fechado, angulo)`; `fechado` negativo arregala, `angulo` positivo fica bravo. De frente, passe `angulo` e `-angulo` em cada olho. Expõe `.g`, `.ring`, `.core`, `.lid`, `.brow`. Em pele quente, use `bloom` no tom da pele |
| `arm(parent, {color, under, hi, sucker, suckerIn, rim})` | tentáculo, cauda, cipó, cobra; `.set(raiz, {ang, len, w, curl, wave, phase, side, target, pull, afina, ponta})` devolve a linha de centro, com `.n` (normal) e `.w` (largura) em cada ponto. Para cauda grossa, `afina: 0.3` e `ponta: 0.5`, ou um tufo por cima |
| `limb(parent, {color, hi, w1, w2, rim, rimX, rimY})` | membro com IK; `.set(ombro, alvo, l1, l2, dobra)`, `dobra` = 1 ou -1 escolhe o lado do joelho. Devolve o ponto final real, com `.joelho`. `.escala(k)` ajusta a espessura |
| `flatten(ant, cor)` | deixa uma cópia em um tom só, para sombra projetada |

## Atuação
| Função | Uso |
|---|---|
| `humor([[t, "normal"], [t2, "medo"]], transicao?, tabela?)` | devolve `T → {lid, brow, boca, abre, feliz, rubor}`, com `back.out` em cada troca. Estados em `HUMOR`: normal, dormindo, sorriso, feliz, orgulho, triste, chateado, surpreso, medo, grito, cansado, bravo, forcado, timido, falando, decidido, alivio |
| `gestos([[t, "repouso"], [t2, "acena"]], transicao?, tabela?)` | devolve `T → {e: [x, y], d: [x, y]}`, mãos em coordenadas locais. Estados em `GESTO`: repouso, ombros, cima, frente, peito, quadril, aberto, acena, aponta, pega, defesa, cabeca. Pensado para corpo de raio perto de 160 |
| `piscada(T, seed)` | 0 a 1, para somar na pálpebra |

## Efeitos
| Função | Uso |
|---|---|
| `impacts(parent, hits, pontos, {cores, faiscas, n, seed})` | estrela, anéis e faíscas; chame `.render(t)` no render da cena |
| `shake(hits, amps, t)` | retorna `{x, y, pulse}` para somar na câmera |

## Rig de formiga
`makeAnt(parent, svg, id, paleta)` com paletas em `Art.PAL` (`fogo`, `noite`, `fogoSombra`, `noiteSombra`) ou um objeto com as mesmas chaves. Depois, `ant.pose(p)` a cada quadro:

`{x, y, s, flip, rot, gaster, head, mand, brow, browY, lid, look: [x, y], a1, a2, a1f, a2f, sx, sy, rimX, rimY, feet: [6 pontos], ground, shadow, shadowOp}`

Pés em coordenadas de cena: `[frente, meio, trás]` do lado de perto, depois os mesmos três do lado de longe. `gaitFeet(ant, p, distancia, chao)` calcula a marcha (exige `p.x0`, o x inicial). `ant.point(p, lx, ly)` e `ant.headPoint(p, lx, ly)` convertem ponto local em cena, para prender objetos ou mirar faíscas; a ponta da mandíbula fica perto de `(318, 40)`.

## Personagem novo

Escreva em `assets/personagens.js` do projeto, que `novo_projeto.py` cria e o `index.html` já carrega, para todas as cenas enxergarem. Os modelos são:

| Arquivo | Serve para |
|---|---|
| `makeAnt` em `assets/kit/art.js` | bicho com patas |
| `makeOctopus`, `makeClam` em `assets/exemplo-polvo/assets/polvo.js` | corpo mole; objeto que abre e fecha |
| `makeCat`, `makeStar` em `assets/exemplo-gato/assets/personagens.js` | quadrúpede com rabo; objeto com cauda de luz |
| `vidro`, `cerebro` em `assets/exemplo-vazamento/assets/personagens.js` | corpo com líquido e rachaduras, humores e gestos, variações de forma |

Copie a ordem das camadas, não a anatomia.

Crie no `<svg>` um `<defs>` antes de pedir recortes; o modelo de cena já traz, e `Art.defsOf(svg)` devolve o elemento.

1. Defina cada parte como um path em coordenadas locais, com a origem no centro do corpo e olhando para a direita.
2. Monte de trás para a frente: membros de longe, tronco, membros de perto, cabeça.
3. Em cada parte, por `part`: sombra chapada embaixo, faixas, pílulas de brilho, marquinhas.
4. Todas as transformações saem de uma função `pose(p)`, com membros em coordenadas de cena para os pés ficarem cravados.
5. Duas paletas por personagem: uma normal e uma em contraluz. Em contraluz, o personagem ainda é colorido, só que mais escuro, e os olhos seguem brilhando.
