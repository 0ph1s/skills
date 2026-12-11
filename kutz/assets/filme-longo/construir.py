"""Gera compositions/*.html e index.html a partir de roteiro/cenas.py e roteiro/fontes/<id>.js.
Os tempos são absolutos do filme; aqui viram tempo local de cada cena. Rode: python roteiro/construir.py
Edite sempre roteiro/: compositions/ e index.html são reescritos a cada rodada."""
import html
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("cenas", ROOT / "roteiro" / "cenas.py")
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)
CENAS = mod.CENAS
fx = lambda v: f"{v:.3f}".rstrip("0").rstrip(".")

TEMPLATE = """<template>
  <style>
    #root {{ position: absolute; inset: 0; overflow: hidden; background: {fundo}; }}
    #{id}-bg, #{id}-lz, #{id}-fg {{ position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }}
    #{id}-bg {{ z-index: 1; }}
    #{id}-lz {{ z-index: 3; mix-blend-mode: screen; }}
    #{id}-fg {{ z-index: 4; }}
    #{id}-flash {{ position: absolute; inset: 0; z-index: 6; background: #fff; opacity: 0; }}
    #root .kz-h {{ position: absolute; z-index: 2; opacity: 0; }}
    #root .kz-t {{ position: absolute; z-index: 2; text-align: center; font-family: Montserrat; font-weight: 700; color: #fff; letter-spacing: -0.01em; }}
    #root .kz-t span {{ display: inline-block; opacity: 0; }}
  </style>
  <div id="root" data-composition-id="{id}" data-width="1920" data-height="1080">
    <svg id="{id}-bg" viewBox="0 0 1920 1080" data-layout-ignore><defs></defs></svg>
{textos}
    <svg id="{id}-lz" viewBox="0 0 1920 1080" data-layout-ignore><defs></defs></svg>
    <svg id="{id}-fg" viewBox="0 0 1920 1080" data-layout-ignore><defs></defs></svg>
{flash}
  </div>
  <script>
    Cena.criar({{ id: "{id}", ini: {ini}, fim: {fim}, textos: {tx}, flash: {fl}, monta(c) {{
      const {{ el, lin, rad, lane, rng, pill, ticks, star4, bush, scallops, leaf, stars, coral, impacts, part, eye, limb, arm, humor, gestos, GESTO, rolo, integra }} = Art;
      const {{ cobre, abre, raios, gotaDesenho }} = Cena;
      const P = Props;
{corpo}
    }} }});
  </script>
</template>
"""

INDEX = """<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <script src="assets/art.js"></script>
    <script src="assets/cena.js"></script>
    <script src="assets/mundos.js"></script>
    <script src="assets/props.js"></script>
    <script src="assets/personagens.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #090434; }}
      #root {{ width: 100%; height: 100%; position: relative; overflow: hidden; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{total}" data-width="1920" data-height="1080">
{hosts}
{audio}
{extras}
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
"""


def vozes():
    arq = ROOT / "roteiro" / "vozes.json"
    return json.loads(arq.read_text(encoding="utf8")) if arq.exists() else []


def construir():
    comp = ROOT / "compositions"
    comp.mkdir(exist_ok=True)
    for f in comp.glob("*.html"):
        f.unlink()
    hosts = []
    for C in CENAS:
        id_, ini, fim = C["id"], C["ini"], C["fim"]
        hosts.append(f'      <div id="{id_}" data-composition-id="{id_}" data-composition-src="compositions/{id_}.html" data-start="{fx(ini)}" data-duration="{fx(fim - ini)}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"></div>')
        fonte = ROOT / "roteiro" / "fontes" / f"{id_}.js"
        corpo = fonte.read_text(encoding="utf8") if fonte.exists() else f'c.mundo("{C.get("mundo", "noite")}");'
        blocos, tx = [], []
        for i, t in enumerate(C.get("textos", [])):
            size = t.get("size", 120)
            lh = int(size * 1.2)
            x = t.get("x", 960)
            y = t.get("y", 240)
            w = min(t.get("w", 1760), 2 * min(x, 1920 - x))
            halo = t.get("halo")
            tid = f"{id_}-t{i}"
            d = dict(em=t["em"], ate=t.get("ate", fim), w=[], sai=t.get("sai", t.get("ate", fim) < fim - 0.01))
            if halo:
                hw = t.get("hw", min(1500, len(t["t"]) * size * 0.72 + 420))
                hh = t.get("hh", size * 3.2)
                hid = f"{id_}-h{i}"
                blocos.append(f'    <div id="{hid}" class="kz-h" data-layout-ignore style="left:{x - hw / 2:.0f}px;top:{y - hh / 2:.0f}px;width:{hw:.0f}px;height:{hh:.0f}px;background:radial-gradient(closest-side,{halo}f0 0%,{halo}b8 48%,{halo}00 100%);"></div>')
                d["h"] = hid
            spans = []
            for j, palavra in enumerate(t["t"].split(" ")):
                sid = f"{tid}w{j}"
                d["w"].append(sid)
                cor = f' style="color:{t["cor"][j]}"' if t.get("cor") and t["cor"][j] else ""
                spans.append(f'<span id="{sid}"{cor}>{html.escape(palavra)}</span>')
            blocos.append(f'    <div id="{tid}" class="clip kz-t" data-start="{fx(max(0, t["em"] - ini))}" data-duration="{fx(d["ate"] - max(ini, t["em"]))}" data-track-index="2" style="left:{x - w / 2:.0f}px;width:{w:.0f}px;top:{y - lh / 2:.0f}px;font-size:{size}px;line-height:{lh}px;">{" ".join(spans)}</div>')
            tx.append(d)
        flash = f'    <div id="{id_}-flash" data-layout-ignore></div>' if C.get("flash") else ""
        corpo_ind = "\n".join("      " + ln for ln in corpo.splitlines())
        (comp / f"{id_}.html").write_text(TEMPLATE.format(id=id_, ini=fx(ini), fim=fx(fim), fundo=C.get("fundo", "#090434"), textos="\n".join(blocos), flash=flash, tx=json.dumps(tx, ensure_ascii=False), fl=json.dumps(C.get("flash", [])), corpo=corpo_ind), encoding="utf8")

    V = vozes()
    fim_voz = max((v["inicio"] + v["duracao"] for v in V), default=0)
    total = getattr(mod, "TOTAL", None) or max(C["fim"] for C in CENAS)
    if fim_voz > total + 0.01:
        print(f"aviso: a voz termina em {fim_voz:.2f} s e as cenas em {total:.2f} s; o fim da voz seria cortado.")
    audio = []
    vv = getattr(mod, "VOLUME_VOZ", 1)
    for i, v in enumerate(V, 1):
        audio.append(f'      <audio id="voz{i}" class="clip" src="{v["arquivo"]}" data-start="{fx(v["inicio"])}" data-duration="{fx(v["duracao"])}" data-track-index="5" data-volume="{vv}"></audio>')
    if (ROOT / "assets" / "sfx_mix.wav").exists():
        vs = getattr(mod, "VOLUME_EFEITOS", 0.8)
        audio.append(f'      <audio id="sfx" class="clip" src="assets/sfx_mix.wav" data-start="0" data-duration="{fx(total)}" data-track-index="6" data-volume="{vs}"></audio>')
    (ROOT / "index.html").write_text(INDEX.format(total=fx(total), hosts="\n".join(hosts), audio="\n".join(audio), extras=getattr(mod, "EXTRAS", "")), encoding="utf8")
    print(f"ok: {len(CENAS)} cenas, {fx(total)} s")


if __name__ == "__main__":
    construir()
