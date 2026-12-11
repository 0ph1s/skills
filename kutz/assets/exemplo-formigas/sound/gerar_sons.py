"""Partitura do filme de exemplo: cada som tem uma causa na tela. Os tempos saem das pistas das cenas."""
from pathlib import Path

from kutz_som import *

iniciar(4.0)
ROOT = Path(__file__).resolve().parent.parent

bed = Bus()
foley = Bus()
voice = Bus()
hits = Bus()
air_ = Bus()
magic = Bus()
ui = Bus()

# CENA 1 (0.00-1.05): noite, passinhos, migalha brilhando
bed.b[: int(1.05 * SR)] += crickets(1.05) * 0.018
wind = lp(noise(4.0), 500)
wind = wind / np.max(np.abs(wind))
fw = np.ones(int(4.0 * SR))
fw[int(1.05 * SR) :] = 0.0
fw[int(0.98 * SR) : int(1.05 * SR)] = np.linspace(1, 0, int(1.05 * SR) - int(0.98 * SR))
bed.add(wind * fw, 0, 0.05)
magic.add(fade(shimmer(1.05), 0.1, 0.05), 0, 0.016)

# passos em tripode, cada formiga no seu lado do estereo
for i, at in enumerate(np.arange(0.03, 0.56, 0.083)):
    foley.add(tick(rng.uniform(2700, 3800)), at, 0.12 + i * 0.008, -0.58 + i * 0.03)
for i, at in enumerate(np.arange(0.07, 0.62, 0.091)):
    foley.add(tick(rng.uniform(3200, 4300)), at, 0.11 + i * 0.008, 0.58 - i * 0.03)
# cabecas virando
foley.add(chitin(2600) , 0.57, 0.16, -0.32)
foley.add(chitin(3100), 0.64, 0.16, 0.32)
# mandibulas abrindo + rosnado comecando
voice.add(snap(2300), 0.80 + FRAME, 0.46, -0.3)
voice.add(snap(1750), 0.86 + FRAME, 0.46, 0.3)
voice.add(growl(0.24, 74, 92, 0.1), 0.81, 0.1, -0.3)
voice.add(growl(0.20, 92, 108, 0.6), 0.85, 0.08, 0.3)

# texto: pops discretos (um por palavra)
ui.add(pop(760, 200), 0.12 + FRAME, 0.26, 0)
ui.add(pop(1040, 260), 0.20 + FRAME, 0.2, 0)

# CENA 2 (1.05-1.85): close, tensao
air_.add(whoosh(0.2, 900, 3600), 0.96, 0.36, 0)
ui.add(pop(820, 210), 1.10 + FRAME, 0.26, 0)
ui.add(pop(1120, 280), 1.16 + FRAME, 0.2, 0)
voice.add(growl(0.8, 66, 96, 0.3), 1.05, 0.2, -0.5)
voice.add(growl(0.8, 88, 126, 0.9), 1.05, 0.17, 0.5)
foley.add(stridulate(0.8, 34, 78, 3600), 1.05, 0.2, -0.38)
foley.add(stridulate(0.8, 40, 92, 4700), 1.05, 0.17, 0.38)
# abre-fecha das mandibulas (tempos da pista mF/mN)
voice.add(snap(2300), 1.29 + FRAME, 0.62, -0.42)
voice.add(snap(2600), 1.35 + FRAME, 0.74, -0.42)
voice.add(snap(1650), 1.43 + FRAME, 0.62, 0.42)
voice.add(snap(1900), 1.49 + FRAME, 0.74, 0.42)
# bote e faisca entre as pontas
air_.add(whoosh(0.13, 500, 2600), 1.48, 0.3, 0)
hits.add(impact(0.34, 2400, 1.4), 1.57 + FRAME, 0.3, 0)
magic.add(zap(0.24), 1.56, 0.14, 0)
debris_a = debris(0.3, 8)
foley.add(debris_a, 1.58, 0.1, 0.1)
# as duas recuam: inspiracao antes do golpe
air_.add(riser(0.3, 300, 3800), 1.695, 0.52, 0)

# CENA 3 (1.85-3.00): TRES GOLPES (com 1 frame de atraso depois da imagem)
H = [1.98 + FRAME, 2.38 + FRAME, 2.72 + FRAME]
air_.add(whoosh(0.15, 700, 3400, 3.0), 1.85, 0.34, -0.2)
air_.add(whoosh(0.15, 800, 3900, 3.0), 1.85, 0.34, 0.2)
hits.add(impact(1.0, 1180, 1.0), H[0], 1.0, 0)
hits.add(impact(1.1, 1380, 0.9), H[1], 1.0, -0.1)
hits.add(impact(1.3, 980, 0.78), H[2], 1.0, 0.12)
for h, g in zip(H, (0.2, 0.2, 0.26)):
    foley.add(debris(0.5, 16), h, g, rng.uniform(-0.3, 0.3))
# empurra-empurra: carapaca rangendo e pes raspando
foley.add(stridulate(0.32, 62, 110, 3100), 2.04, 0.3, -0.12)
foley.add(stridulate(0.28, 84, 128, 4000), 2.44, 0.3, 0.12)
scrape = bp(noise(0.72), 1800, 5500)
scrape *= (0.5 + 0.5 * np.sin(2 * np.pi * 21 * t_axis(0.72))) * np.sin(np.pi * np.linspace(0, 1, len(scrape))) ** 0.5
foley.add(scrape, 2.0, 0.045, 0)
voice.add(growl(0.32, 92, 132, 0.2), 2.03, 0.13, -0.4)
voice.add(growl(0.28, 118, 164, 0.7), 2.43, 0.13, 0.4)
# virada: inspiracao e o arremesso
air_.add(riser(0.09, 500, 3000), 2.635, 0.32, 0)
air_.add(whoosh(0.72, 500, 5200, 0.8, 1.6), 2.73, 0.46, 0.45)

# gritinho subindo enquanto a formiga da noite voa
gt = t_axis(0.9)
gf = 620 * (3.2 ** (gt / 0.9)) * (1 + 0.035 * np.sin(2 * np.pi * 15 * gt))
gph = np.cumsum(gf) / SR
gy = 2 * (gph % 1) - 1
yelp = bp(gy, 500, 3400) * np.minimum(1, gt / 0.03) * (1 - gt / 0.9) ** 1.6
voice.add(yelp, 2.78, 0.06, 0.6)

# CENA 4 (3.00-4.00): o sol
magic.add(pad(1.0), 3.0, 0.9, 0)
magic.add(fade(shimmer(1.0), 0.25, 0.04), 3.0, 0.03, 0)
foley.add(crunch(), 3.34 + FRAME, 0.42, -0.08)
ui.add(pop(640, 170), 3.34 + FRAME, 0.22, -0.08)
foley.add(chitin(2200), 3.53, 0.2, -0.1)
magic.add(ping(), 3.74 + FRAME, 0.34, 0.42)
magic.add(ping() * 0.5, 3.74 + FRAME + 0.085, 0.2, 0.2)

stems = {
    "ambiente": bed.b,
    "passos_carapaca": reverb(foley.b, 0.16),
    "mandibulas_rosnado": reverb(voice.b, 0.2),
    "golpes": reverb(hits.b, 0.32),
    "ar_whoosh": reverb(air_.b, 0.1),
    "brilho_sol_ping": reverb(magic.b, 0.4),
    "texto_pops": reverb(ui.b, 0.14),
}
masterizar(stems, ROOT / "assets" / "sfx_mix.wav", ROOT / "sound" / "stems")
