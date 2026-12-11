---
name: kutz
description: Cria animações no estilo kutz, 2D vetorial e chapado com cores muito saturadas, sombras em índigo nunca pretas, brilho em anéis, profundidade por camadas, muito detalhe miúdo e texto branco bold com o personagem passando na frente, usando HyperFrames, com efeitos sonoros gerados em Python. Serve de poucos segundos a vários minutos, inclusive filme narrado com voz pronta. Use sempre que o usuário disser "kutz" ou "estilo kutz", ou pedir vídeo, animação, explainer ou cena curta "nesse estilo", "no estilo das referências" ou em ilustração 2D flat saturada, mesmo sem citar HyperFrames. Use também para ajustar um filme já feito nesse estilo. Não use para pixel art, 3D, vídeo de câmera real ou motion design corporativo de UI.
---

# Kutz

Filmes em que cada plano parece uma ilustração de livro infantil cara: cor no limite, luz construída em camadas, profundidade em 2D e detalhe em toda superfície. Para ver o resultado, abra `assets/exemplo-formigas/quadros.jpg` e `assets/exemplo-vazamento/quadros.jpg` antes de desenhar o primeiro plano.

Esta skill cuida do visual. A mecânica de vídeo é da skill `hyperframes:hyperframes`: carregue ela primeiro e siga o contrato dela.

O filme é sempre original. Use a gramática das referências, não um quadro delas: personagens, logotipos e cenas específicas não são copiados.

**Comandos:** `<cli hyperframes>` é `npx hyperframes`. Com o plugin HyperFrames instalado, é `node <plugin>/skills/hyperframes/scripts/plugin-cli.mjs` (regras em `references/plugin-installation.md` daquela skill).

**Caminhos:** aqui, `assets/kit/...`, `assets/exemplo-...` e `scripts/...` são arquivos desta skill. Num projeto, o kit é copiado para `assets/` e `sound/` do próprio projeto.

## Como trabalhar

### 0. Confira o FFmpeg
O `check` já falha sem ele (`audio_source_unreadable`), então veja antes com `<cli hyperframes> doctor`. Instalar no sistema é decisão do usuário (`winget install --id Gyan.FFmpeg -e`). Sem resposta dele, instale numa pasta temporária:
```bash
npm i --prefix <pasta temporária> ffmpeg-static ffprobe-static
```
São duas pastas no PATH, e ele não persiste entre comandos do agente: repita em cada chamada. No Git Bash, escreva `/c/Users/...`, porque em `C:/...` os dois pontos quebram a lista.
```bash
export PATH="/c/.../node_modules/ffmpeg-static:/c/.../node_modules/ffprobe-static/bin/win32/x64:$PATH"
```

### 1. Decida o filme em palavras
Antes de abrir código, escreva uma tabela curta, um plano por linha: tempo, o que acontece, mundo de cor, acento, texto e o que causa o corte. Se o assunto vier solto, resolva você mesmo e siga, porque o pedido curto é normal aqui. Só pare para perguntar se o filme passar de ~15 s e contar uma história (a skill hyperframes define esse passo).

**Filme longo ou com voz pronta:** siga `references/filme-longo.md`, que substitui os passos 2 a 5.

Três ideias que levam longe:
- Mundos de cor vizinhos diferentes (`references/estilo.md`, seção 1).
- Texto curto, de preferência com número, e uma virada no último quadro de leitura. "1 MIGALHA / 2 FORMIGAS / 0 PIEDADE" funciona porque conta a história sozinho.
- Tempo para ver: de 1,5 a 2,5 s por plano. O usuário achou acelerado o filme de 5 planos em 5 s, então, em 5 s, faça três planos.

**Nunca esqueça:** todo filme termina com um plano de "deixe o like e se inscreva" (ou variação equivalente, encaixada no tom e no tema do vídeo). Planeje esse plano já na tabela do passo 1 — não é um adendo de última hora.

### 2. Monte o projeto
```bash
<cli hyperframes> init <pasta> --skip-skills --skill=hyperframes
python scripts/novo_projeto.py <pasta> --duracoes 1.8,1.6,2 --textos "1 MIGALHA;2 FORMIGAS;0 PIEDADE"
```
Isso cria uma cena por plano a partir de `assets/modelos/cena.html`, com o kit e um som inicial. Cada cena já nasce válida, com uma criaturinha de exemplo: troque mundo e ator por dentro, mantendo a estrutura numerada dela.

### 3. Desenhe de trás para a frente
Siga a pilha de `references/estilo.md`, seção 4: céu, longe, meio em degraus, chão, atores, moldura desfocada. Passe o kit (`references/kit.md`) em vez de escrever formas do zero. Quando o filme pedir outro personagem, construa como descrito no fim de `references/kit.md`, em `assets/personagens.js` do projeto, que todas as cenas enxergam.

Há quatro filmes para consultar. Leia só o que se parece com o plano da vez:

| Exemplo | O que mostra |
|---|---|
| `assets/exemplo-formigas/compositions/` | `s1` plano aberto com marcha, `s2` close com sombra projetada, `s3` luta com impactos, `s4` contraluz em abertura circular |
| `assets/exemplo-polvo/` | `s1` personagem espiando, `s2` membros abrindo um a um, `s3` tinta cobrindo a tela, `s4` a tinta abrindo sobre um mundo claro. `assets/polvo.js` tem corpo mole e objeto que abre |
| `assets/exemplo-gato/` | quadrúpede, telhado e cidade. `s3` contraluz com íris que fecha, `s4` queda com fundo que rola, `s5` panqueca com fantasma. Camada de luz em `s1` |
| `assets/exemplo-vazamento/` | 8min41 narrados, 58 cenas. Personagem com líquido e estado único, escritório, teatro, quarto, celular, cérebro, monstro |

### 4. Dê vida
Pistas `lane`, `render(t)` e tween-relógio, conforme `references/movimento.md`. Trabalhe primeiro a pose de cada batida, depois a vida contínua.

### 5. Som
Escreva a partitura em `sound/gerar_sons.py`, seguindo `references/som.md`, e rode. Faça isso depois das pistas, porque os tempos saem delas.

### 6. Olhe e corrija
```bash
<cli hyperframes> check --json
<cli hyperframes> snapshot --review
<cli hyperframes> snapshot --at 0.7,1.75,2.75
```
Abra as folhas e pelo menos um quadro em tamanho cheio de cada plano. Sem `data-beat`, o `--review` escolhe momentos fixos e pode pular a batida principal: use `--at` nas poses que importam. Passe a lista abaixo, corrija, e olhe de novo o que mudou.

### 7. Entregue
Siga a skill hyperframes: abra o preview, renderize, confira e escreva `REVIEW.md`.
```bash
<cli hyperframes> render --output renders/<nome>.mp4
<cli hyperframes> audio renders/<nome>.mp4 --json
```

## O olho do estilo

Passe em cada plano. Os sinais de que saiu do estilo:

- **Preto ou cinza:** sombra sem cor, meio-tom lavado. Gire para índigo e sature.
- **Contorno em volta das formas:** tire, e separe por valor e rim.
- **Brilho de um blur só:** refaça com núcleo, anéis e halo.
- **Brilho bege ou raio marrom:** veja se a luz está na camada `lz` e esfrie o anel de fora para magenta (`references/estilo.md`, seção 3).
- **Plano sem moldura:** falta primeiro plano escuro desfocado. É a causa mais comum de parecer achatado.
- **Superfície lisa:** falta marquinha, pílula de brilho, nervura. Olhe em tamanho cheio, porque a folha de contato esconde isso.
- **Dois planos com a mesma paleta:** troque um mundo.
- **Texto com caixa, contorno ou sombra dura:** use a mancha escura no tom do fundo. Em céu claro, a mancha marrom parece sujeira: use o tom do alto do céu.
- **Texto na frente de tudo:** ponha atrás do ator, cruzando as letras.
- **Luz branca sobre branco:** um brilho branco some na frente do sol, e uma estrela branca some no miolo do olho. Dê uma borda saturada, troque a cor ou mude o lugar.
- **Rosto lavado:** halo em `screen` passando por cima da pele vira salmão ou cinza. O halo do olho vai no tom da pele (`bloom`, `bloomOp`), e a luz de um objeto no colo fica atrás do personagem.
- **Objeto ou braço na frente do rosto:** a pérola, a tocha ou o braço esticado que tampa a cara mata a atuação. Coloque no colo ou ao lado.
- **Personagem igual ao fundo em valor:** no contraluz, escureça o personagem mas deixe os olhos acesos, e dê rim também aos membros (`limb` aceita `rim`).

## Armadilhas já pagas

- **`screen` no svg de atores:** o `z-index` de `fg` isola a camada, e ali o `screen` não vê o fundo. Luz vai em `lz`, que tem `mix-blend-mode` na tag inteira. O modelo já vem assim; os exemplos formigas e polvo são anteriores a isso.
- **`data-motion-blur`:** cria uma caixa escura em volta do texto com mancha. Deixe desligado, ou desligue na camada do texto e confira quadro a quadro.
- **Ids entre cenas:** gradiente ou clipPath repetido faz uma cena pintar com a cor da outra. Prefixe com o id da cena.
- **Blur em primeiro plano:** `style="filter:blur(...)"` em `<g>` de moldura funciona; use só nela, pois em tudo pesa e tira a nitidez que é do estilo.
- **Antena ou braço cobrindo a palavra-chave:** a sobreposição é desejada, mas confira também os quadros do bote, pois o ator se move. O número precisa continuar legível.
- **Mover o texto:** mude `left` e `width` juntos. Só `left` faz o texto passar da tela e dispara `container_overflow`.
- **`bush` dentro de janela ou quadro:** use `scallops`. Mesmo com base baixa, que tira as pontas redondas, as bolhas do `bush` escapam alguns pixels; só serve dentro de um `clipPath`. Se aparecer canto reto em fundo claro, sobreponha `scallops`.
- **Tela escura no corte:** uma passagem que cobre a tela não pode ficar toda escura por mais de ~0,15 s, senão parece falha. Veja a receita em `references/movimento.md`.
- **Raiz de membro:** forma que afina precisa nascer redonda, e a faixa clara da barriga precisa nascer fina, senão aparece um corte reto no close. `Art.arm` já faz isso.
- **Personagem que muda de escala:** `limb` nasce com espessura fixa. Chame `.escala(k)` e prenda a pata no ponto que `.set` devolve, que encurta quando o alvo passa do alcance.
- **Personagem escondido:** o que fica atrás de um objeto ainda aparece por baixo dele. Recorte com um `clipPath` na altura da base.
- **Aviso `line_unread`:** em filme curto de montagem, a linha fica menos de 2 s de propósito. Mantenha e explique no `REVIEW.md`, ou aumente se o filme tiver tempo.
- **Aviso `dead_stretch`:** apareceu em trechos com movimento, provavelmente porque não enxerga pose animada dentro de `render(t)`. Confira na folha antes de mexer, e diga no `REVIEW.md` o que olhou.
- **Filme grande é lento:** não há render de trecho, e 8min41 levam mais de 30 minutos. Junte os ajustes antes de renderizar e confira com `snapshot --at`.

## Referências novas

Se o usuário trouxer uma pasta de frames para ajustar o estilo:
```bash
python scripts/estudar_referencia.py <frames> <saida_temporaria>
```
Abra as folhas, compare com `references/estilo.md` e proponha a diferença antes de mudar a skill.
