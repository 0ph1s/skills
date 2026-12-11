"""Partitura de efeitos: cada som tem uma causa na tela, em tempo absoluto do filme.
Um capítulo de cada vez, para não segurar o filme inteiro na memória."""
from pathlib import Path

from kutz_som import *

ROOT = Path(__file__).resolve().parent.parent
m = Mixagem(__TOTAL__)

c = m.capitulo(0, __TOTAL__)
c.add("gota", bolha(280, 1100, 0.09), 2.2 + FRAME, 0.34, 0.3)
c.fecha()

m.salvar(ROOT / "assets" / "sfx_mix.wav")
