"""Le uma pasta de frames de referencia: folhas de contato, paleta dominante e medidas de saturacao.

Uso: python estudar_referencia.py <pasta_de_frames> <pasta_de_saida> [--passo 6] [--amostras 15]
Depois de rodar, abra as folhas com a ferramenta de leitura de imagem e olhe alguns frames em tamanho cheio;
os numeros dizem o quanto, mas so olhando se ve como a luz e o detalhe funcionam.
"""
import argparse
from collections import Counter
from pathlib import Path

import numpy as np
from PIL import Image


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("entrada")
    ap.add_argument("saida")
    ap.add_argument("--passo", type=int, default=6, help="usa 1 frame a cada N nas folhas")
    ap.add_argument("--amostras", type=int, default=15, help="frames com paleta medida")
    a = ap.parse_args()

    fs = sorted(p for p in Path(a.entrada).iterdir() if p.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp"))
    if not fs:
        raise SystemExit("nenhuma imagem encontrada")
    out = Path(a.saida)
    out.mkdir(parents=True, exist_ok=True)

    idx = list(range(0, len(fs), a.passo))
    w, h = 480, 270
    for s in range(0, len(idx), 20):
        folha = Image.new("RGB", (w * 5, h * 4), (40, 40, 40))
        for k, i in enumerate(idx[s : s + 20]):
            folha.paste(Image.open(fs[i]).convert("RGB").resize((w, h)), ((k % 5) * w, (k // 5) * h))
        folha.save(out / f"folha_{s // 20}.png")

    print(f"{len(fs)} frames; folhas em {out}")
    print("frame  sat_media  brilho  %luz_forte  paleta (cor:%area)")
    for i in np.linspace(0, len(fs) - 1, a.amostras).astype(int):
        im = Image.open(fs[i]).convert("RGB").resize((320, 180))
        arr = np.asarray(im) / 255.0
        mx, mn = arr.max(2), arr.min(2)
        sat = ((mx - mn) / np.maximum(mx, 1e-3)).mean()
        q = np.asarray(im.quantize(colors=8, kmeans=2).convert("RGB")).reshape(-1, 3)
        cont = Counter(map(tuple, q)).most_common(8)
        pal = " ".join("#%02x%02x%02x:%d" % (*c, n * 100 // len(q)) for c, n in cont)
        print(f"{i + 1:5d}  {sat:9.2f}  {mx.mean():6.2f}  {(mx > 0.9).mean() * 100:9.1f}  {pal}")


if __name__ == "__main__":
    main()
