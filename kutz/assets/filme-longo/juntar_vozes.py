"""Junta as transcrições em uma linha do tempo só, usando roteiro/vozes.json.
Antes, transcreva cada voz para roteiro/voz<N>/ (references/filme-longo.md). Uso: python roteiro/juntar_vozes.py
Escreve roteiro/transcricao_global.json e roteiro/frases.txt. Leia frases.txt inteiro: transcrição erra nomes."""
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
R = Path(__file__).resolve().parent
vozes = json.loads((R / "vozes.json").read_text(encoding="utf8"))
todos = []
for i, v in enumerate(vozes, 1):
    arq = R / f"voz{i}" / "transcript.json"
    if not arq.exists():
        sys.exit(f"faltou {arq}: transcreva a voz {i} primeiro.")
    for x in json.loads(arq.read_text(encoding="utf8")):
        todos.append({"id": f"v{i}{x['id']}", "text": x["text"], "start": round(x["start"] + v["inicio"], 3), "end": round(x["end"] + v["inicio"], 3), "voz": i})
(R / "transcricao_global.json").write_text(json.dumps(todos, ensure_ascii=False, indent=0), encoding="utf8")
frase, ini, linhas = [], None, []
for x in todos:
    ini = x["start"] if ini is None else ini
    frase.append(x["text"])
    if re.search(r"[.?!]$", x["text"]):
        linhas.append(f"{ini:7.2f} {x['end']:7.2f}  {' '.join(frase)}")
        frase, ini = [], None
if frase:
    linhas.append(f"{ini:7.2f} {todos[-1]['end']:7.2f}  {' '.join(frase)}")
(R / "frases.txt").write_text("\n".join(linhas), encoding="utf8")
print(f"ok: {len(todos)} palavras, {len(linhas)} frases, voz até {todos[-1]['end']:.2f} s")
