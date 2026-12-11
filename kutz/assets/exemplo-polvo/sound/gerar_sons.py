"""Partitura do polvo e da perola: cada som tem uma causa na tela."""
from pathlib import Path

from kutz_som import *

iniciar(5.0)
ROOT = Path(__file__).resolve().parent.parent

ambiente = Bus()
agua = Bus()
molhado = Bus()
concha = Bus()
golpes = Bus()
ar = Bus()
brilho = Bus()
ui = Bus()

# CENA 1 (0-1.2): abismo, quase silencio
fundo = lp(noise(5.0), 240)
fundo = fundo / np.max(np.abs(fundo))
env = np.ones(len(fundo))
env[int(3.6 * SR):] = 0.35
env[int(3.0 * SR):int(3.6 * SR)] = np.linspace(1, 0.35, int(3.6 * SR) - int(3.0 * SR))
ambiente.add(fundo * env, 0, 0.1)
for at in rng.uniform(0.05, 1.1, 9):
    agua.add(bolha(rng.uniform(240, 420), rng.uniform(800, 1500)), at, rng.uniform(0.03, 0.07), rng.uniform(-0.6, 0.8))
brilho.add(fade(shimmer(1.2), 0.1, 0.05), 0, 0.02)
ui.add(pop(760, 200), 0.10 + FRAME, 0.26, 0)
ui.add(pop(1040, 260), 0.17 + FRAME, 0.2, 0)
# concha abrindo: rangido lento de dobradica
concha.add(stridulate(0.34, 16, 34, 1500), 0.0, 0.3, 0.55)
concha.add(snap(760), 0.02, 0.2, 0.55)
brilho.add(ping(0.3), 0.58, 0.1, 0.4)
molhado.add(squish(300, 120), 0.5, 0.2, -0.45)
molhado.add(squish(420, 160), 0.62, 0.16, -0.4)
# olhos arregalando logo antes do corte
ui.add(pop(640, 1300, 0.07), 1.0 + FRAME, 0.24, -0.4)

# CENA 2 (1.2-2.2): os oito bracos, cada um um tom acima
ar.add(whoosh(0.2, 900, 3400), 1.1, 0.34, 0)
ui.add(pop(820, 210), 1.25 + FRAME, 0.26, 0.2)
ui.add(pop(1120, 280), 1.31 + FRAME, 0.2, 0.2)
for i in range(8):
    at = 1.2 + 0.04 + i * 0.058 + 0.06
    molhado.add(squish(300 * 1.13 ** i, 150 * 1.1 ** i), at, 0.42, -0.55 + i * 0.16)
    agua.add(bolha(300 * 1.1 ** i, 1000 * 1.1 ** i), at + 0.02, 0.05, -0.55 + i * 0.16)
voz = growl(0.42, 150, 200, 0.2) * 0.5
molhado.add(voz, 1.76, 0.11, -0.2)
ar.add(riser(0.3, 300, 3200), 1.9, 0.42, 0)
ar.add(whoosh(0.16, 900, 4600, 2.6), 2.06, 0.4, 0.3)

# CENA 3 (2.2-3.6): pega, a concha morde, cabo de guerra, tinta
molhado.add(borracha(0.16, 240, 620), 2.2, 0.18, 0.15)
molhado.add(squish(600, 180), 2.36 + FRAME, 0.42, 0.35)
concha.add(stridulate(0.2, 20, 60, 1300), 2.38, 0.3, 0.5)
T1 = 2.60 + FRAME
T2 = 3.00 + FRAME
golpes.add(impact(1.2, 760, 0.82), T1, 1.0, 0.3)
concha.add(snap(620), T1, 0.7, 0.3)
foley = debris(0.5, 16)
concha.add(foley, T1, 0.2, 0.3)
molhado.add(borracha(0.4, 280, 980), T1 + 0.01, 0.24, 0.1)
molhado.add(stridulate(0.36, 40, 90, 2400), T1 + 0.03, 0.2, 0.1)
golpes.add(impact(0.62, 1400, 1.25), T2, 0.72, 0.25)
molhado.add(boing(230), T2, 0.5, 0.2)
ar.add(whoosh(0.42, 600, 3000, 1.0), T2 + 0.01, 0.36, -0.55)
molhado.add(squish(180, 60, 0.3), T2 + 0.03, 0.6, -0.2)
ar.add(nuvem_grave(0.62), 3.0, 0.8, -0.1)

# CENA 4 (3.6-5): a tinta abre e o polvo sobe ao sol
ar.add(nuvem_grave(0.34, 380, 1500), 3.56, 0.4, 0)
brilho.add(pad(1.4), 3.6, 0.82, 0)
brilho.add(fade(shimmer(1.4), 0.25, 0.04), 3.6, 0.03, 0)
for i in range(26):
    at = 3.62 + i * 0.045
    if at < 5:
        agua.add(bolha(rng.uniform(280, 520), rng.uniform(900, 2100)), at, rng.uniform(0.05, 0.1), rng.uniform(-0.2, 0.3))
for at in (3.64, 3.85, 4.06, 4.27):
    molhado.add(squish(260, 110, 0.13), at, 0.2, 0.05)
# a concha la embaixo, pequena, ainda mordendo o nada
concha.add(snap(1500), 4.22 + FRAME, 0.2, 0.55)
concha.add(snap(1650), 4.72 + FRAME, 0.18, 0.55)
molhado.add(squish(360, 200), 4.46 + FRAME, 0.34, 0)
brilho.add(ping(), 4.58 + FRAME, 0.3, 0.15)
brilho.add(ping() * 0.5, 4.58 + FRAME + 0.085, 0.18, 0.05)

stems = {
    "ambiente": ambiente.b,
    "agua": reverb(agua.b, 0.22),
    "molhado": reverb(molhado.b, 0.16),
    "concha": reverb(concha.b, 0.22),
    "golpes": reverb(golpes.b, 0.32),
    "ar": reverb(ar.b, 0.1),
    "brilho": reverb(brilho.b, 0.4),
    "texto": reverb(ui.b, 0.14),
}
masterizar(stems, ROOT / "assets" / "sfx_mix.wav", ROOT / "sound" / "stems", pico_db=-3.0, drive=2.4)
