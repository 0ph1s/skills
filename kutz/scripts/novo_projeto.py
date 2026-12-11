"""Coloca o kit kutz em um projeto HyperFrames recem-criado com `hyperframes init`.

Uso, filme curto:
  python novo_projeto.py <pasta> --duracoes 1.8,1.6,2 --textos "1 MIGALHA;2 FORMIGAS;0 PIEDADE"
Cria index.html, compositions/s1..sN.html, assets/art.js, sound/kutz_som.py, sound/gerar_sons.py
e o audio inicial (assets/sfx_mix.wav).

Uso, filme longo ou com voz (references/filme-longo.md):
  python novo_projeto.py <pasta> --longo --vozes 1.mp3,2.mp3,3.mp3
Cria roteiro/ com a tabela de cenas e o gerador, copia as vozes e calcula onde cada uma entra.
Sem --vozes, comeca com uma cena de 6 s. Medir as vozes exige ffprobe no PATH.

Recusa sobrescrever se ja houver cenas, para nao apagar trabalho; use --forcar so quando for isso mesmo que se quer.
"""
import argparse
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

KIT = Path(__file__).resolve().parent.parent / "assets"

INDEX = """<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <script src="assets/art.js"></script>
    <script src="assets/personagens.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #07012e; }}
      #root {{ width: 100%; height: 100%; position: relative; overflow: hidden; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{total}" data-width="1920" data-height="1080">
{hosts}
      <audio id="sfx" class="clip" src="assets/sfx_mix.wav" data-start="0" data-duration="{total}" data-track-index="5" data-volume="1"></audio>
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
"""

HOST = """      <div id="{id}" data-composition-id="{id}" data-composition-src="compositions/{id}.html" data-start="{start}" data-duration="{dur}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"></div>"""

SOM = '''"""Partitura do filme: cada som precisa de uma causa na tela. Veja references/som.md."""
from pathlib import Path

from kutz_som import *

iniciar({total})
ROOT = Path(__file__).resolve().parent.parent

golpes = Bus()
ui = Bus()
{pops}
stems = {{"golpes": reverb(golpes.b, 0.32), "texto_pops": reverb(ui.b, 0.14)}}
masterizar(stems, ROOT / "assets" / "sfx_mix.wav", ROOT / "sound" / "stems")
'''


def fmt(x):
    return f"{x:.3f}".rstrip("0").rstrip(".")


def sem_texto(html):
    """Cena sem texto: tira mancha, texto e as tweens deles, em vez de deixar um clipe vazio."""
    html = re.sub(r"\s*/\*[^*]*mancha[^*]*\*/", "", html)
    html = re.sub(r"\s*#\w+-(halo|txt)( span)? \{[^}]*\}", "", html)
    keep = [ln for ln in html.split("\n") if not re.search(r'-(halo|txt|w1|w2)"', ln)]
    return "\n".join(keep)


def duracao(arq):
    try:
        r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(arq)], capture_output=True, text=True, check=True)
    except FileNotFoundError:
        sys.exit("ffprobe nao esta no PATH: veja a instalacao temporaria do FFmpeg no SKILL.md.")
    return float(r.stdout.strip())


def longo(dest, a):
    rot = dest / "roteiro"
    if (rot / "cenas.py").exists() and not a.forcar:
        sys.exit(f"{rot / 'cenas.py'} ja existe. Nada foi alterado; use --forcar para sobrescrever.")
    base = KIT / "filme-longo"
    (rot / "fontes").mkdir(parents=True, exist_ok=True)
    (dest / "assets").mkdir(exist_ok=True)
    (dest / "sound").mkdir(exist_ok=True)
    for nome in ("art.js", "cena.js", "mundos.js", "props.js"):
        shutil.copy(KIT / "kit" / nome, dest / "assets" / nome)
    shutil.copy(KIT / "kit" / "kutz_som.py", dest / "sound" / "kutz_som.py")
    for nome in ("construir.py", "palavras.py", "juntar_vozes.py"):
        shutil.copy(base / nome, rot / nome)
    pers = dest / "assets" / "personagens.js"
    if not pers.exists():
        pers.write_text("/* Personagens e pecas deste filme. Exponha em window.Filme; o modelo de construcao esta em references/kit.md. */\nwindow.Filme = {};\n", encoding="utf8")
    vozes, t = [], 0.0
    if a.vozes:
        (dest / "assets" / "voz").mkdir(parents=True, exist_ok=True)
        for i, arq in enumerate(a.vozes.split(","), 1):
            origem = Path(arq.strip())
            alvo = dest / "assets" / "voz" / f"{i}{origem.suffix}"
            shutil.copy(origem, alvo)
            d = duracao(alvo)
            vozes.append({"arquivo": f"assets/voz/{i}{origem.suffix}", "inicio": round(t, 4), "duracao": round(d, 4)})
            t += d + a.respiro
        t -= a.respiro
    (rot / "vozes.json").write_text(json.dumps(vozes, indent=1), encoding="utf8")
    fim = round(t, 3) if vozes else 6.0
    cenas = (base / "cenas.py").read_text(encoding="utf8").replace("__FIM__", fmt(fim)).replace("__EM__", fmt(min(1.0, fim / 2)))
    (rot / "cenas.py").write_text(cenas, encoding="utf8")
    shutil.copy(base / "a1.js", rot / "fontes" / "a1.js")
    sons = (base / "gerar_sons.py").read_text(encoding="utf8").replace("__TOTAL__", fmt(fim))
    (dest / "sound" / "gerar_sons.py").write_text(sons, encoding="utf8")
    subprocess.run([sys.executable, str(dest / "sound" / "gerar_sons.py")], check=True)
    subprocess.run([sys.executable, str(rot / "construir.py")], check=True)
    if vozes:
        print(f"vozes: {len(vozes)}, terminam em {fmt(fim)} s. Proximo passo: transcrever cada uma para roteiro/voz<N>/ (references/filme-longo.md).")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pasta")
    ap.add_argument("--duracoes", help="filme curto: segundos por cena, separados por virgula")
    ap.add_argument("--textos", default="", help="filme curto: texto de cada cena, separado por ponto e virgula")
    ap.add_argument("--longo", action="store_true", help="filme longo ou com voz")
    ap.add_argument("--vozes", default="", help="filme longo: arquivos de voz, separados por virgula, na ordem")
    ap.add_argument("--respiro", type=float, default=0.8, help="filme longo: segundos entre uma voz e a seguinte")
    ap.add_argument("--forcar", action="store_true")
    a = ap.parse_args()

    dest = Path(a.pasta)
    if not (dest / "hyperframes.json").exists():
        sys.exit(f"{dest} nao parece um projeto: rode `hyperframes init` primeiro.")
    if a.longo:
        longo(dest, a)
        return
    if not a.duracoes:
        sys.exit("faltou --duracoes (filme curto) ou --longo.")
    comp = dest / "compositions"
    if comp.exists() and any(comp.glob("*.html")) and not a.forcar:
        sys.exit(f"{comp} ja tem cenas. Nada foi alterado; use --forcar para sobrescrever.")

    durs = [float(x) for x in a.duracoes.split(",")]
    textos = a.textos.split(";") if a.textos else []
    comp.mkdir(exist_ok=True)
    (dest / "assets").mkdir(exist_ok=True)
    (dest / "sound").mkdir(exist_ok=True)
    shutil.copy(KIT / "kit" / "art.js", dest / "assets" / "art.js")
    shutil.copy(KIT / "kit" / "kutz_som.py", dest / "sound" / "kutz_som.py")
    pers = dest / "assets" / "personagens.js"
    if not pers.exists():
        pers.write_text("/* Personagens e pecas compartilhados entre as cenas deste filme. Exponha em window.Filme. */\nwindow.Filme = {};\n", encoding="utf8")

    modelo = (KIT / "modelos" / "cena.html").read_text(encoding="utf8")
    hosts, pops, start = [], [], 0.0
    for i, d in enumerate(durs, 1):
        sid = f"s{i}"
        partes = (textos[i - 1] if i <= len(textos) else "").strip().split(" ", 1)
        w1, w2 = partes[0], partes[1] if len(partes) > 1 else ""
        html = modelo.replace("__ID__", sid).replace("__DUR__", fmt(d)).replace("__W1__", w1).replace("__W2__", w2)
        if not w1:
            html = sem_texto(html)
        (comp / f"{sid}.html").write_text(html, encoding="utf8")
        hosts.append(HOST.format(id=sid, start=fmt(start), dur=fmt(d)))
        if w1:
            pops.append(f"ui.add(pop(780, 210), {fmt(start + 0.1)} + FRAME, 0.28, 0)")
            if w2:
                pops.append(f"ui.add(pop(1060, 270), {fmt(start + 0.17)} + FRAME, 0.22, 0)")
        start += d

    (dest / "index.html").write_text(INDEX.format(total=fmt(start), hosts="\n".join(hosts)), encoding="utf8")
    gs = dest / "sound" / "gerar_sons.py"
    if not gs.exists() or a.forcar:
        gs.write_text(SOM.format(total=fmt(start), pops="\n".join(pops)), encoding="utf8")
    subprocess.run([sys.executable, str(gs)], check=True)
    print(f"ok: {len(durs)} cenas, {fmt(start)} s em {dest}")


if __name__ == "__main__":
    main()
