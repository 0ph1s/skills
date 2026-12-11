# Filme longo e narrado

Use quando houver voz pronta ou o filme passar de ~30 s. Substitui os passos 2 a 5 do `SKILL.md`; o estilo, o olho e a entrega continuam iguais. Exemplo completo: `assets/exemplo-vazamento/`, com 8min41 e 58 cenas. Ele traz uma versão anterior da estrutura (`Filme.cena`, `luzSolucao`); no kit os nomes são `Cena.criar` e `raios`.

## 1. Monte e transcreva

```bash
<cli hyperframes> init <pasta> --skip-skills --skill=hyperframes
python scripts/novo_projeto.py <pasta> --longo --vozes 1.mp3,2.mp3,3.mp3
```
As vozes entram em `assets/voz/`, com 0,8 s entre elas (`--respiro`), e `roteiro/vozes.json` guarda onde cada uma começa. Depois, dentro do projeto:

```bash
<cli hyperframes> models install parakeet
<cli hyperframes> transcribe assets/voz/1.mp3 --dir roteiro/voz1 --engine parakeet --language pt --json
python roteiro/juntar_vozes.py
python roteiro/palavras.py 0 80
```
Repita o `transcribe` para cada voz. Não use o modelo padrão, `small.en`, que traduz para inglês.

Leia `roteiro/frases.txt` inteiro. A transcrição erra nomes ("Fastinger", "Christian Neff"): escreva o nome certo na tela e peça ao usuário para conferir no áudio, porque você não ouve. Nunca acelere nem corte a voz sem pedido; se ela passar da duração pedida, diga.

## 2. Decida a imagem

A voz é do usuário; a imagem, não. Siga `story.md` da skill hyperframes: três histórias de verdade, em palavras, e pare uma vez para ele escolher. Procure a imagem nas palavras do próprio roteiro: "ela vaza" e "gota a gota" deram o filme inteiro. Depois escreva `SPEC.md`.

Dê ao espectador um placar que ele acompanha sem explicação, como o nível do líquido. Guarde esse dado em um lugar só (`Filme.estado(T)` no exemplo), para os planos nunca discordarem.

## 3. Divida pela voz

- **A voz é o relógio.** Escreva todo tempo em segundos absolutos do filme, copiados de `palavras.py`.
- **Planos de 3 a 12 s**, com algo novo a cada 2 a 4 s, preso a uma palavra. Os 0,8 s de montagem não valem aqui.
- **Texto na tela só com a palavra-chave**, nunca a frase que está sendo dita. Ele entra na palavra que o diz.
- **Um mundo de cor por capítulo**, e um gesto de passagem entre capítulos.
- O corte entre cenas acontece logo antes da primeira palavra da frase seguinte.

## 4. Escreva as cenas

| Arquivo | O que tem |
|---|---|
| `roteiro/cenas.py` | tabela: `C("a1", ini, fim, T("TEXTO", em, y=, x=, size=, halo=, ate=, cor=[...]), fundo=, flash=[...])`, volumes e música em `EXTRAS` |
| `roteiro/fontes/<id>.js` | corpo da cena: recebe `c`, devolve `(T) => {...}` |
| `assets/personagens.js` | personagens do filme, em `window.Filme` |
| `assets/mundos.js`, `assets/props.js` | 12 mundos e 40 objetos prontos para adaptar |
| `sound/gerar_sons.py` | efeitos por capítulo (`references/som.md`) |

Depois de mudar qualquer coisa em `roteiro/`, rode `python roteiro/construir.py`. Ele reescreve `compositions/` e `index.html`, então não edite esses arquivos à mão.

Cena típica, com `T` em tempo absoluto:
```js
const W = c.mundo("escritorio", { janela: 1120 });
const CH = W.chao;
c.camera({ cy: 760, z: [[78.35, 1.0], [89.19, 1.06, "power1.inOut"]] });
const ab = abre(c, 900, 640, 78.35, 0.7);
const h = humor([[78.35, "normal"], [81.7, "timido"], [87.2, "triste"]]);
const m = gestos([[78.35, "repouso"], [82.7, "acena"]]);
c.pop(P.balao(c.ator, "UMA PERGUNTA", { size: 40 }), 1240, 420, { em: 82.71, ate: 84.1, bob: 3 });
return (T) => { ab(T); /* poses do personagem com h(T) e m(T) */ };
```

O que `c` oferece:

| Chamada | Efeito |
|---|---|
| `c.mundo(nome, op)` | monta um mundo; `.chao`, `.far`, `.mid`, `.near` |
| `c.camera({z, x, y, cx, cy})` | zoom e pan em pistas |
| `c.treme([t...], [força...])` | tremor de impacto |
| `c.trilha(g, {x, y, s, r, o, sx, sy})` | cada campo é valor, pista ou função de `T` |
| `c.pop(g, x, y, {em, ate, s, r, bob, d})` | nasce com mola, some em `ate` |
| `c.cai(g, x, y, {em, ate, d, alto, s, r})` | cai de cima, bate e achata |
| `c.voa(g, a, b, {em, ate, some, arco, r:[,], s:[,]})` | de um ponto a outro |
| `c.gota(x, y0, y1, em, {s, cores})`, `c.respingo(x, y, em, {s, cores})` | queda por gravidade e impacto |
| `c.bg`, `c.lz`, `c.fg`, `c.ator`, `c.lzAtor`, `c.fore`, `c.topo` | camadas: fundo, luz, atores, moldura desfocada e o que fica por cima de tudo |

Fora de `c`: `cobre(c, x, y, t0, t1, {cores})` e `abre(c, x, y, t0, d, {cores})` fazem a passagem de capítulo, e `raios(c, x, y, em, {cor, forca})` faz a luz que entra. As três devolvem uma função para chamar no render.

**Uma passagem repetida é aceitável só entre capítulos.** Dentro do capítulo, corte seco com causa na tela.

## 5. Olhe sem renderizar

- `snapshot --at` com 20 a 40 tempos por vez, nas palavras importantes. A folha revela colisão de texto e o que ficou cortado.
- Depois do render, uma folha do filme inteiro, deslocando o início em 3 s na segunda:
```bash
ffmpeg -i renders/<nome>.mp4 -vf "fps=1/6,scale=320:-1,tile=9x10" -frames:v 1 folha.png
```
- Conferências que mais pegaram erro: texto atrás de rolha ou objeto alto, folha da moldura sobre o texto, objetos entrando fora de hora.

## 6. Custos de referência

Com 58 cenas e 8min41: `check` 3min43, `snapshot` 40 s a 2 min, render 36 a 39 min, 187 MB com `--crf 20`. Junte os ajustes antes de cada render.
