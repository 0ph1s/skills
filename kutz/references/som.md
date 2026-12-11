# Som: `assets/kit/kutz_som.py`

Efeitos sintetizados só com numpy e scipy, com semente fixa. `novo_projeto.py` copia a biblioteca para `sound/`, e `sound/gerar_sons.py` é a partitura (`assets/exemplo-formigas/sound/gerar_sons.py` é uma completa).

```python
from pathlib import Path
from kutz_som import *

iniciar(4.0)                       # duração do filme, antes de criar Bus
ROOT = Path(__file__).resolve().parent.parent
golpes = Bus()
golpes.add(impact(1.0), 1.98 + FRAME, 1.0, 0)   # (som, tempo, ganho, pan -1..1)
masterizar({"golpes": reverb(golpes.b, 0.32)}, ROOT / "assets" / "sfx_mix.wav", ROOT / "sound" / "stems")
```

## Sons prontos
| Função | Som |
|---|---|
| `impact(força, base, pitch)` | golpe: sub, estalo, ressonância de carapaça |
| `debris(d, n)` | pedacinhos caindo depois do golpe |
| `chitin(base)`, `snap(base)` | clique seco; estalo de mandíbula ou garra |
| `tick(freq, d)` | passo pequeno |
| `pop(f0, f1, d)` | texto chegando |
| `whoosh(d, f0, f1, curva, q)`, `riser(d, f0, f1)` | ar passando; inspiração antes do golpe, termina seco |
| `growl(d, f0, f1, fase)` | rosnado |
| `stridulate(d, taxa0, taxa1, base)` | rangido de inseto |
| `zap(d)` | faísca elétrica |
| `crickets(d)` | noite (retorna estéreo; some direto em `bus.b`) |
| `shimmer(d)`, `pad(d)` | brilho agudo; acorde quente sem batida |
| `ping(d)` | estrelinha |
| `crunch(d, n)` | mordida, algo quebrando |
| `bolha(f0, f1, d)` | bolha estourando |
| `squish(f0, f1, d)` | coisa molhada se mexendo |
| `borracha(d, f0, f1)` | borracha esticando |
| `boing(f0, d)` | mola soltando |
| `nuvem_grave(d, f0, f1)` | massa grande cobrindo tudo |
| `latao(d, base, tau)` | metal: tampa, troféu, panela |
| `miado(d, f0, f1, vib)` | voz de bicho |
| `apito(d, f0, f1)` | queda de desenho animado |
| `zumbido(d, f)` | celular vibrando |
| `alarme(d)` | despertador |
| `lapis(d)` | lápis no papel |

Filtros e peças para compor sons novos: `bp, lp, hp, noise, exp_env, fade, sweep_noise, t_axis`. `varrer(bus, x, at, ganho, p0, p1)` é um `Bus.add` com pan que anda, para quem cruza a tela.

## Como compor

- Cada som tem uma causa na tela; som sem causa soa como template. Tire os tempos das pistas das cenas.
- Pico um quadro depois da imagem (`+ FRAME`), porque a luz chega antes do som.
- Organize em Bus por família (ambiente, passos, voz, golpes, ar, brilho, texto) e mande para `reverb` com pouco em passos e bastante em brilho.
- Use pan seguindo a posição na tela; dois personagens ficam cada um num lado.
- Varie os repetidos: outro `base`, outro `rng.uniform`. O mesmo golpe três vezes é o sinal mais fácil de perceber.
- Contraste entre cenas: noite quase silenciosa antes de explosão alta, e o clímax sobe em tensão com `riser`.
- O filme curto dispensa música de fundo. Em filme com mais de 15 s que conta algo, siga `references/sound.md` da skill hyperframes: `pad` não substitui música.
- Com voz por cima, efeito vai baixo e entre as palavras. Só o golpe do filme passa da voz.

## Filme longo

Um `Bus` ocupa cerca de 200 MB em 8 minutos. Trabalhe por capítulo, com tempos absolutos:
```python
m = Mixagem(521.25)
c = m.capitulo(0, 34.7)
c.add("gota", bolha(280, 1100), 5.35 + FRAME, 0.5, -0.5)   # família, som, tempo, ganho, pan
c.fecha()
m.salvar(ROOT / "assets" / "sfx_mix.wav")
```
Famílias com reverb próprio: `gota`, `golpe`, `ar`, `gesto`, `brilho`, `voz`, `metal`, `amb`. Efeitos sob a voz sem sumir: `VOLUME_EFEITOS = 0.8` em `roteiro/cenas.py`. Partitura completa: `assets/exemplo-vazamento/sound/gerar_sons.py`.

## Música

Exige login (`<cli hyperframes> auth login`). `media-use resolve --type bgm` pode pedir um CLI à parte, e o motor de áudio pega só o primeiro resultado, em geral com menos de 30 s. Para achar faixas longas:
```bash
node <plugin-cli.mjs> --script <esta skill>/scripts/musica.mjs --lib <plugin>/skills/media-use/audio/scripts/lib/heygen.mjs listar lista.json "warm minimal piano" "gentle acoustic documentary"
node <plugin-cli.mjs> --script <esta skill>/scripts/musica.mjs --lib <plugin>/skills/media-use/audio/scripts/lib/heygen.mjs baixar lista.json 0 assets/bgm/leito.mp3
```
A duração anunciada pode ser maior que a real: confira com `ffprobe` e meça a energia com `audio <faixa> --json` (o campo `envelope` mostra onde ela entra). Encadeie faixas em `<audio>` com alguns segundos de sobreposição, `data-fade-in`, `data-fade-out` e `data-media-start`.

Sob a voz, mire cerca de -32 LUFS: `data-volume` perto de 0,15 para faixa em -15 LUFS. Para a música crescer num momento, posicione a faixa de modo que a entrada dela caia na palavra (`data-start` = tempo da palavra menos o tempo da entrada na faixa) e use `data-automation` para o volume. Exemplo em `assets/exemplo-vazamento/roteiro/cenas.py`, na variável `EXTRAS`.

## Verificar

Rode `audio assets/sfx_mix.wav --json` da CLI para ajustar sem renderizar, e `audio <video> --json` no fim. Confira: `lufsIntegrated` entre -16 e -14, `truePeakDb` abaixo de -1, `clipping.count` 0, e `onsets` batendo com os golpes.

`drive` em `masterizar` muda o volume geral, para cima ou para baixo: comece com o padrão, 1,35. No filme do gato, 1,35 deu -15,4 LUFS, 1,5 deu -14,9, 2,0 deu -13,2 e 2,5 deu -12. Ele mantém o pico de amostra, mas o pico real sobe (de -2,3 a -1,0 dB nessa faixa), e o AAC do vídeo sobe mais um pouco.

O som é medido, não ouvido: diga isso ao entregar.
