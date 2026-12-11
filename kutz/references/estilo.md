# Estilo kutz: a gramática visual

Medido em 251 frames de referência. Se o usuário tiver a pasta e o pedido for sutil, abra alguns frames: os números dizem o quanto, mas a luz só se entende olhando.

## Índice
1. Cor e mundos de cor
2. Saturação e valor
3. Luz e brilho
4. Profundidade em 2D
5. Detalhe
6. Forma e personagem
7. Texto

## 1. Cor e mundos de cor

Cada plano é um mundo de cor próprio, e o filme salta entre eles. É o que faz 4 segundos parecerem ricos: repetir a paleta em dois planos seguidos achata tudo. Escolha o mundo pelo que o momento sente, não pelo que o objeto "é".

As sombras são cor, nunca preto. O mais escuro de qualquer plano ainda é índigo, azul-marinho ou petróleo.

Paletas medidas nas referências (cor dominante primeiro):

| Mundo | Cores | Bom para |
|---|---|---|
| Noite violeta | `#090434 #281869 #170e4f #3e3788 #734fa3 #5c1a91 #bb94ce` | calma, mistério, abertura |
| Violeta profundo | `#0f0337 #090125 #170854 #2f1274 #2c1aa6 #673acb` + acento `#31a0cc` `#e7b17b` | espaço, escala |
| Rosto na penumbra | `#170936 #0f062d #000220 #362093` + olhos `#4fa8ff` | close, tensão |
| Azul para lilás | `#4057c9 #605cd1 #8362da #ab73e2` + escuro `#0e074d` e carmim `#7a1250` | mão, detalhe, revelação |
| Ciano limpo | `#10b5fd #33d5f5 #3fdfef #50ebee` + `#1f5c7b` | objeto único no vazio |
| Selva dourada | `#256b45 #edc32e #729b43 #01062e #a64d38 #e8861f #fee6a1` | panorama, deslumbre |
| Selva sombria | `#181d3d #04354d #296f5c #00042a #5827a6` | perigo, espreita |
| Sol e ferrugem | `#fdf796 #fcd41c #fae969 #631c07 #8a510c #071e1c` + figura `#1c1a73` | clímax, epifania |
| Caverna quente | `#2a042f #e89453 #911f4e #7818d5 #470724` | intimidade, fogueira |
| Pântano ácido | `#f7ed31 #96c109 #7a2d13 #1a0547 #392999 #0c7666` | estranheza |
| Pétala magenta (do filme de exemplo) | `#c2298f #d044a8 #ad2088` + mancha `#3a0458` | confronto, humor |
| Explosão (do filme de exemplo) | `#fffbd0 #ffe04a #ff8a12 #e8245f #7a0f8c #16044f` | impacto |

Combine por contraste de vizinhos: a noite faz o magenta gritar, o magenta faz o dourado parecer luz. Um mundo escuro pede um único acento quente e pequeno, porque é ali que o olho vai cair.

## 2. Saturação e valor

- Saturação média (HSV) de 0,75 a 0,95 em planos escuros; só cai a 0,45-0,6 em planos claros com muito branco. Um meio-tom acinzentado é o erro mais visível do estilo.
- Ao escurecer, gire o matiz para azul/violeta em vez de só tirar luz. Ao clarear, gire para amarelo. Por isso `#ffd21f → #ff7a12 → #c2150f` é um corpo laranja, e não um laranja com preto.
- Um quadro tem poucas áreas brancas puras, e elas são as fontes de luz. Reserve o branco para isso e para o texto.

## 3. Luz e brilho

O brilho aqui é construído, não é um blur só. Da fonte para fora:

1. **Núcleo branco chapado**, com borda dura.
2. **Anéis chapados** concêntricos, de borda dura, em cor saturada. Em fundo escuro, esfrie para fora: do âmbar ao magenta, com opacidade alta (`#ffa000` 0,85, `#ff4a12` 0,65, `#d0157a` 0,55). Âmbar translúcido sobre índigo vira cor de areia, mesmo em `screen`.
3. **Halo macio** por cima (gradiente radial em `screen`), bem mais largo que os anéis.
4. **Poça de luz** no chão: elipse em `screen` esfriando do âmbar para o magenta.

`Art.glow` faz os três primeiros.

**Camada de luz:** toda luz vai no svg `lz`, entre o texto e os atores, com `mix-blend-mode: screen` na própria tag. Assim ela enxerga o fundo e o texto, e o branco das letras continua branco. Dentro do svg de atores o `z-index` isola o `screen`, e a luz vira uma mancha bege por cima de tudo.

Outros recursos de luz:

- **Contorno de luz (rim)**: uma cópia da silhueta em tom claro, deslocada 3 a 8 px na direção oposta à sombra, atrás da forma. É sempre chapado, e `Art.part` já faz.
- **Gradiente só onde a luz bate**: a mão da referência vai de azul-marinho a carmim nos dedos que tocam a luz. O resto é chapado.
- **Olhos**: órbita escura, anel colorido, núcleo branco, halo em `screen` (`Art.eye`). São a parte mais luminosa de um rosto escuro.
- **Raios**: cunhas chapadas translúcidas saindo da fonte, girando devagar. Em energia, linhas finas com bolinha na ponta. Sobre fundo escuro, âmbar puxa para o marrom: use a cor do próprio mundo. Lilás `#7a5cff` com centro `#d0a0ff` sobre índigo ficou limpo.
- **Flash**: 1 quadro branco no maior impacto do filme, depois decaindo em 3 quadros.

## 4. Profundidade em 2D

A pilha, de trás para a frente:

1. **Céu**: gradiente vertical saturado, com estrelas e losangos.
2. **Longe**: formas grandes em tom próximo do céu, pouca diferença de valor (atmosfera).
3. **Meio**: arbustos de bolhas em 3 a 5 degraus de tom, cada degrau uma camada chapada. O mais próximo da luz é o mais quente.
4. **Chão**: forma com borda de luz; marquinhas e pedrinhas ficam mais densas perto da câmera.
5. **Atores** com sombra de contato em elipse chapada e, em close com chão ou parede atrás, sombra projetada chapada (`Art.flatten` numa cópia do personagem, deslocada). Com céu atrás, não há onde a sombra cair: pule.
6. **Moldura**: silhuetas quase pretas e desfocadas (5 a 9 px) nas bordas, às vezes com rim fino. É o que mais vende profundidade, porque cria um "dentro". Fora da natureza, troque a folha por algo do lugar: encosto de poltrona, plateia, saco de lixo. Com a câmera andando, ela passa também (`references/movimento.md`).

Paralaxe: cada camada escala e desloca pelo mesmo movimento de câmera multiplicado por um fator (0,25 longe, 0,55 meio, 1 ator, 1,9 moldura).

Variação forte: enquadrar o mundo por uma abertura (boca de caverna, círculo, janela), com o quadro escuro em volta.

## 5. Detalhe

O olhar para no detalhe, e o estilo paga isso em toda superfície, mas o detalhe é sempre mais baixo em contraste que a forma, para não competir com ela.

- Marquinhas curtas de ponta redonda (`Art.ticks`), agrupadas, com direção coerente com a superfície. Em pares e trios, parecem desenhadas à mão.
- Nervuras em folhas, faixas em corpos, pintas, pelos finos na silhueta, poros perto da boca.
- Pílulas de brilho nas partes altas de cada volume: uma longa, uma curta ao lado.
- Pedrinhas com sombra chapada e um brilho pequeno.
- Confete flutuante em duas profundidades: pequeno e opaco, grande e translúcido.
- Elementos vivos e pequenos no fundo: vaga-lumes, insetos, poeira dourada.

Regra de zoom: se o close vai mostrar uma peça, ela precisa do dobro de detalhe do plano aberto. Desenhe para o close e deixe sumir no aberto.

## 6. Forma e personagem

- Tudo arredondado; canto vivo só em cristal, pedra e dente.
- **Sem contorno preto em volta das formas.** A separação vem de valor, rim e sombra.
- Cabeça grande, olhos separados, sobrancelha em cápsula grossa (ela faz quase toda a atuação), boca em traço ou mandíbula simples.
- Membros como traços grossos de ponta redonda, afinando para a ponta, com um fio de luz em cima.
- Vista 3/4 falsa: o olho de longe, menor e recortado pela borda da cabeça, dá volume sem sair do 2D.

## 7. Texto

Como aparece nas referências ("15,000", "700,000,000"):

- **Fonte**: sans geométrica bold, branca. Montserrat 700 é a mais próxima entre as disponíveis. Sem contorno, sem sombra dura, sem gradiente.
- **Tamanho**: cerca de 120 a 150 px em 1080p, quase sempre uma linha só, curta. Número grande é o assunto favorito.
- **Mancha atrás**: uma elipse escura macia, no tom escuro do próprio fundo (roxo sobre magenta, marrom sobre madeira). É ela que dá legibilidade sem caixa. Em céu claro, use o azul do alto do céu; marrom parece sujeira. Sobre colinas, verde escuro.
- **Camada**: o texto fica no mundo, atrás do ator. O personagem passa na frente, cobrindo parte das letras. Isso liga o texto à cena.
- **Entrada**: rápida, 0,12 a 0,15 s, cada palavra com poucos quadros de diferença: opacidade, um pouco de escala (1,08 a 1,3) e blur de 8 px saindo. O número entra primeiro.
- **Depois**: parado até sair com o corte. Quem se mexe é a câmera e o ator.
- **Sincronia**: se a frase é a punchline, ela chega no quadro do impacto.
