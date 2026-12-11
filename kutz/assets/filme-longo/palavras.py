"""Mostra as palavras da voz com tempo absoluto do filme. Uso: python roteiro/palavras.py 0 80"""
import json
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
ini, fim = float(sys.argv[1]), float(sys.argv[2])
w = json.load(open(Path(__file__).parent / "transcricao_global.json", encoding="utf8"))
linha = []
for x in w:
    if ini <= x["start"] < fim:
        linha.append(f"{x['text']}@{x['start']:.2f}")
        if x["text"][-1] in ".?!":
            print(" ".join(linha))
            linha = []
if linha:
    print(" ".join(linha))
