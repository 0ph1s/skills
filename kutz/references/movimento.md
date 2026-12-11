# Movimento e direção

## Ritmo

- Um mundo de cor por plano, com tempo de ver. Em filme curto, conte 1,5 a 2,5 s por plano: as referências são montagem de 0,8 a 1,2 s, mas o usuário achou acelerado o filme feito nesse ritmo. Use tão rápido só se ele pedir.
- Com voz, a voz manda: planos de 3 a 12 s, com algo novo a cada 2 a 4 s, preso a uma palavra (`references/filme-longo.md`).
- Segure a piada: a pausa antes da queda vale mais que a queda. Dê de 0,5 a 1 s a ela.
- Um plano, uma leitura. Lidere o olho até onde a ação vai acontecer, faça a ação rápida e segure a reação.
- Câmera nunca parada: avanço lento de 3 a 8% por plano, com paralaxe. Parado de verdade fica só o texto.

## Cortes

Todo corte tem causa na tela: a virada de cabeça leva ao close, o recuo leva à investida, o arremesso leva à cena em que o objeto chega voando. Corte no quadro mais rápido do movimento e mantenha direção e velocidade dos dois lados.

Formas de passagem que funcionam no estilo: corte seco em ação, flash branco de 1 quadro, abertura em íris, um objeto que vira o mundo, e a moldura escura que passa na frente da câmera. Evite crossfade entre mundos, que mistura as cores e dá lama.

**Objeto cobre a tela** (tinta, fumaça, bolhas): bom para trocar de mundo. Coloque a massa entre o cenário e o herói, para ele escapar na frente dela. A massa nasce num ponto fixo e só termina de cobrir nos últimos quadros, com um `power2.in`. A cena seguinte começa com as mesmas cores e já abre um buraco no primeiro quadro. A tela fica toda escura por no máximo ~0,15 s. Tire a moldura desfocada antes do corte, senão ela salta. Exemplo: `exemplo-polvo`, `s3` e `s4`.

**Contagem na tela:** se o texto diz um número, mostre esse número acontecendo. Os oito braços abrem um a um com 0,058 s de diferença, cada um com um som um tom acima.

Comece a cena com o ator já em quadro, mesmo que entrando. Um quadro de palco vazio logo depois do corte lê como erro.

## Câmera que anda

O zoom do modelo não dá conta de queda, corrida ou travelling. Para isso, faixas em laço:

```js
const parede = rolo(bg, 1400, (g, i) => { /* desenhe 1400 px de parede em g */ });
const v = lane([[0, 1500], [0.5, 2600, "power2.in"]]); /* velocidade em px/s */
/* no render */
parede.render(integra(v, 0, t) * 0.7); /* o fator é a paralaxe */
```

Cada profundidade tem seu rolo e seu fator: céu 0,14, longe 0,3, parede 0,7, riscos 1,2, moldura 1,9. Riscos de velocidade grossos e translúcidos; finos e brancos parecem chuva. Exemplo: `assets/exemplo-gato/compositions/s4.html`.

A moldura também passa, em rolo próprio, desfocada: blocos escuros nas bordas. Evite que cruze o miolo do plano, onde vira uma barra sobre o personagem.

## Atuação

- Antecipação, ação, exagero, assentamento. Mudança de humor passa pela pálpebra e pela sobrancelha, com `back.out`: `Art.humor` e `Art.gestos` fazem isso a partir de uma lista de estados.
- Nunca mova dois lados iguais ao mesmo tempo: uma mandíbula responde 0,1 s depois da outra, cada perna tem sua fase.
- Contato vende tudo: pés cravados com IK (`Art.limb`, `Art.gaitFeet`), objeto preso a um ponto da mão ou boca. Calcule a altura do corpo a partir da rotação, senão a cauda atravessa o chão quando o bicho empina.
- Vida contínua com senos de frequências diferentes, por parte: antena 15 a 30 Hz de oscilação angular, respiração lenta, tremor quando bravo.

## Impacto

Na ordem, no mesmo quadro: flash, estrela chapada em três tons (`Art.impacts`), anéis de choque, faíscas em pílula, poeira em bolhas nos pés, tremor (`Art.shake`) e um empurrão de zoom. O tamanho cresce golpe a golpe, e o último é o maior.

## Eases por papel

Chegada: `expo.out`, `power4.out`. Personagem: `back.out(1.7 a 3)`. Câmera: `power1.inOut`. Saída e carga: `power2.in`, `power3.in`. Linear só para rotação contínua e o relógio.

## Rig como função do tempo

Toda pose vem de pistas `Art.lane([[t, valor, ease], ...])`, lidas dentro de um `render(t)` chamado por uma única tween-relógio. Assim um quadro não depende do anterior e o render sai idêntico mesmo buscando para trás; tweens soltas num objeto de parâmetros ficam com valor velho quando o GSAP renderiza de trás para a frente.

Texto, mancha e flash podem ser tweens GSAP normais, em elementos DOM. Aleatório só com `Art.rng(semente)`; para algo que muda por quadro, semente em `Math.floor(t * 30)`.
