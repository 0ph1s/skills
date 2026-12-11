"""Partitura de efeitos: cada som tem uma causa na tela. Tempos absolutos do filme, das cenas em roteiro/fontes.
O filme é longo demais para um Bus só (521 s em float64 pede 400 MB por faixa), então sai capítulo por capítulo."""
from pathlib import Path

import numpy as np

import kutz_som as K
from kutz_som import *

ROOT = Path(__file__).resolve().parent.parent
TOTAL = 521.25
saida = np.zeros((int(TOTAL * SR) + SR, 2), dtype=np.float32)


def latao(d, base, tau=0.16):
    t = t_axis(d)
    x = sum(a * np.sin(2 * np.pi * base * r * t) * np.exp(-t / (tau / r ** 0.5)) for r, a in [(1, 1), (1.47, 0.8), (2.09, 0.7), (2.74, 0.5), (3.61, 0.35)])
    x = x + 0.5 * bp(noise(d), 1800, 6000) * np.exp(-t / 0.012)
    return fade(x / np.max(np.abs(x)), 0.0005, 0.02)


def bzz(d, f=190):
    t = t_axis(d)
    x = np.sign(np.sin(2 * np.pi * f * t)) * (0.6 + 0.4 * np.sin(2 * np.pi * 28 * t))
    return fade(bp(x, 150, 2600), 0.01, 0.02)


def alarme(d):
    t = t_axis(d)
    g = (np.sin(2 * np.pi * 7.5 * t) > 0).astype(float)
    x = (np.sin(2 * np.pi * 1750 * t) + 0.5 * np.sin(2 * np.pi * 2630 * t)) * g
    return fade(x / 1.5, 0.005, 0.01)


def lapis(d):
    x = noise(d) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t_axis(d)) ** 2)
    return fade(bp(x, 2400, 7000), 0.01, 0.02)


class Cap:
    """Um capítulo: buses próprios, tempos absolutos, soma na mix final."""

    def __init__(self, ini, fim, seed):
        self.ini, self.fim = ini, fim
        iniciar(fim - ini + 1.2, seed)
        K._ir = None
        self.gota = Bus()
        self.golpe = Bus()
        self.ar = Bus()
        self.gesto = Bus()
        self.brilho = Bus()
        self.amb = Bus()

    def add(self, bus, x, T, g=1.0, pan=0.0):
        getattr(self, bus).add(x, T - self.ini, g, pan)

    def fecha(self):
        mix = reverb(self.gota.b, 0.3) + reverb(self.golpe.b, 0.26) + reverb(self.ar.b, 0.1) + reverb(self.gesto.b, 0.08) + reverb(self.brilho.b, 0.45) + self.amb.b
        i0 = int(round(self.ini * SR))
        n = min(len(mix), len(saida) - i0)
        saida[i0 : i0 + n] += mix[:n].astype(np.float32)


# ---------- gestos que se repetem ----------
def pingo(C, T, pan=0.0, g=0.34, grave=1.0):
    C.add("gota", bolha(rng.uniform(240, 340) * grave, rng.uniform(900, 1300) * grave, 0.09), T + FRAME, g, pan)


def racha(C, T, pan=0.0):
    C.add("golpe", crunch(0.12, 18), T + FRAME, 0.42, pan)
    C.add("gesto", snap(rng.uniform(3200, 4200)), T + FRAME, 0.3, pan)
    C.add("gota", bolha(220, 760, 0.12), T + 0.5, 0.3, pan)


def solda(C, T, pan=0.0):
    C.add("brilho", ping(0.5), T + FRAME, 0.22, pan)
    C.add("gesto", latao(0.3, rng.uniform(1500, 1900), 0.06), T + FRAME, 0.1, pan)
    C.add("brilho", fade(shimmer(0.9), 0.05, 0.3), T, 0.05, pan)


def cobre_ouro(C, T0, T1, pan=0.0):
    C.add("ar", riser(T1 - T0, 300, 2600), T0, 0.26, pan)
    C.add("golpe", nuvem_grave(0.7, 70, 300), T1 - 0.1, 0.16, 0)


def baque(C, T, g=0.34, pan=0.0, pitch=0.8):
    C.add("golpe", impact(0.5, rng.uniform(420, 700), pitch), T + FRAME, g, pan)


def pop_txt(C, T, g=0.09, pan=0.0):
    C.add("gesto", pop(rng.uniform(700, 900), rng.uniform(200, 280)), T + FRAME, g, pan)


def passos(C, t0, t1, ritmo=0.21, g=0.08, pan=0.0):
    for T in np.arange(t0, t1, ritmo):
        C.add("gesto", tick(rng.uniform(1200, 1800), 0.02), T, g, pan)


def amb_grilos(C, t0, t1, g=0.1):
    x = crickets(t1 - t0)
    i = int((t0 - C.ini) * SR)
    n = min(len(x), len(C.amb.b) - i)
    C.amb.b[i : i + n] += x[:n] * g


def amb_ruido(C, t0, t1, lo, hi, g=0.04):
    d = t1 - t0
    x = fade(bp(noise(d), lo, hi), 0.4, 0.4)
    x = x / (np.max(np.abs(x)) + 1e-9)
    C.add("amb", x, t0, g, 0)


# ---------- ABERTURA ----------
C = Cap(0, 34.7, 1)
amb_grilos(C, 0, 34.6, 0.1)
C.add("brilho", ping(0.3), 1.3, 0.1, -0.4)
pingo(C, 5.35, -0.5, 0.5)
pop_txt(C, 5.0, 0.1, 0.5)
for T, pan in [(8.42, -0.5), (10.02, -0.2), (11.78, 0.05)]:
    pop_txt(C, T, 0.14, pan)
    pingo(C, T + 0.3, pan)
C.add("gesto", snap(3200), 13.44 + FRAME, 0.22, 0.05)
passos(C, 6.1, 15.4, 0.21, 0.05)
for i, T in enumerate([15.7, 16.3, 16.9, 17.5, 18.0, 18.5, 19.0, 19.5]):
    pingo(C, T + 0.33, 0.3, 0.26 + i * 0.02)
for i in range(7):
    t0 = 21.05 + i * 0.25 + 0.75
    C.add("gota", bolha(300 * 1.09 ** i, 1100 * 1.09 ** i, 0.09), t0, 0.32, -0.2 + i * 0.12)
for i in range(7):
    C.add("brilho", ping(0.24), 25.2 + i * 0.1 + FRAME, 0.06, -0.2 + i * 0.12)
for i in range(12):
    C.add("gota", bolha(420 + i * 22, 1500 + i * 60, 0.08), 30.9 + i * 0.27, 0.16, 0)
C.add("brilho", fade(shimmer(1.6), 0.2, 0.4), 32.2, 0.08, 0)
cobre_ouro(C, 33.9, 34.64, -0.1)
C.fecha()

# ---------- CONCEITO ----------
C = Cap(34.6, 78.4, 2)
amb_ruido(C, 34.7, 50.3, 500, 2600, 0.03)
C.add("ar", whoosh(0.5, 2600, 500, 1.4), 34.7, 0.2, 0)
pop_txt(C, 37.52, 0.1)
for i in range(4):
    C.add("gesto", pop(1200 + i * 160, 500, 0.05), 41.0 + i * 0.22, 0.1, -0.5)
baque(C, 40.95, 0.26, -0.5, 1.1)
C.add("gesto", boing(320, 0.2), 42.85, 0.14, 0.5)
for i, T in enumerate([44.5, 45.0, 45.4, 45.9, 46.4, 46.9, 47.3, 47.9, 48.4, 49.2]):
    C.add("gesto", chitin(rng.uniform(900, 1300)), T + 0.26, 0.2, 0.2 + (i % 4) * 0.08)
pop_txt(C, 47.6, 0.1, 0.3)
C.add("ar", whoosh(0.3, 700, 3000, 2.0), 50.2, 0.16, 0)
for T, pan in [(54.48, 0.1), (56.24, 0.35), (57.44, 0.6)]:
    pop_txt(C, T, 0.13, pan)
C.add("gesto", lapis(0.25), 55.45, 0.1, -0.4)
C.add("gesto", lapis(0.25), 56.95, 0.1, -0.4)
C.add("ar", riser(6.0, 120, 900), 62.7, 0.06, 0)
C.add("ar", whoosh(0.3, 3000, 400, 2.0), 68.42, 0.26, 0)
C.add("golpe", impact(1.3, 520, 0.7), 68.71 + FRAME, 0.9, 0)
C.add("golpe", debris(0.5, 12), 68.75, 0.14, 0)
for i in range(7):
    C.add("gesto", pop(560 * 1.09 ** i, 1000 * 1.09 ** i, 0.05), 69.5 + i * 0.1 + FRAME, 0.12, -0.6 + i * 0.2)
C.add("ar", whoosh(1.0, 500, 2200, 1.4), 70.3, 0.08, 0.3)
C.add("brilho", ping(0.5), 71.35, 0.14, 0.7)
passos(C, 74.7, 77.5, 0.26, 0.06)
pingo(C, 77.35, -0.1, 0.3)
cobre_ouro(C, 77.7, 78.35)
C.fecha()

# ---------- 1 DESCULPA ----------
C = Cap(78.3, 132.3, 3)
amb_ruido(C, 78.4, 132, 200, 900, 0.02)
C.add("ar", whoosh(0.5, 2600, 500, 1.4), 78.4, 0.18, 0)
pop_txt(C, 78.5, 0.14, -0.5)
for T in [81.67, 84.31, 87.19]:
    baque(C, T + 0.2, 0.3, -0.1, 0.9)
pop_txt(C, 82.71, 0.08, 0.3)
pop_txt(C, 85.27, 0.08, 0.3)
for i, T in enumerate(np.cumsum(np.maximum(0.03, np.linspace(0.16, 0.05, 40))) + 89.6):
    C.add("gesto", tick(2400 + i * 18, 0.012), T, 0.05, -0.4)
C.add("gesto", latao(0.22, 900, 0.06), 96.95, 0.14, 0.3)
C.add("gesto", squish(600, 200, 0.12), 97.05, 0.14, 0.3)
pop_txt(C, 97.2, 0.1, 0.2)
C.add("brilho", ping(0.3), 97.45, 0.08, 0.5)
for T, pan in [(99.67, 0.1), (100.79, 0.4), (102.31, 0.7)]:
    pop_txt(C, T, 0.12, pan)
C.add("ar", whoosh(1.5, 600, 2400, 1.6), 103.9, 0.08, 0.5)
C.add("ar", whoosh(1.2, 2600, 500, 2.2), 105.95, 0.14, -0.3)
baque(C, 107.2, 0.3, -0.4, 1.0)
racha(C, 107.83, -0.4)
C.add("brilho", fade(shimmer(1.0), 0.2, 0.3), 109.4, 0.06, 0)
pop_txt(C, 112.47, 0.1)
for T in [115.59, 119.75]:
    C.add("brilho", ping(0.3), T + FRAME, 0.1, 0.2)
solda(C, 126.1, -0.2)
C.add("gesto", boing(240, 0.3), 126.55, 0.1, -0.2)
pingo(C, 131.25, -0.2, 0.3)
cobre_ouro(C, 131.45, 132.18, -0.2)
C.fecha()

# ---------- 2 COMPARAR ----------
C = Cap(132.1, 186.2, 4)
amb_ruido(C, 132.2, 149, 300, 1500, 0.025)
amb_ruido(C, 155.7, 186, 300, 1500, 0.02)
C.add("ar", whoosh(0.5, 2600, 500, 1.4), 132.2, 0.18, 0)
pop_txt(C, 132.74, 0.14, -0.5)
x = fade(bp(noise(1.5), 900, 5000) * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * t_axis(1.5))), 0.2, 0.6)
C.add("amb", x / np.max(np.abs(x)), 135.5, 0.05, 0.4)
pop_txt(C, 137.54, 0.14, 0.4)
C.add("gesto", lapis(0.5), 141.7, 0.06, -0.3)
C.add("gesto", borracha(0.3, 200, 600), 145.5, 0.12, 0.4)
for i in range(13):
    C.add("gesto", pop(900 + i * 25, 500, 0.04), 149.2 + i * 0.17, 0.05, -0.6 + i * 0.1)
amb_ruido(C, 149.2, 155.6, 500, 3200, 0.018)
C.add("ar", whoosh(0.6, 400, 3000, 2.0), 155.5, 0.2, 0)
for T in np.arange(156.6, 162.5, 0.3):
    C.add("gesto", tick(rng.uniform(2000, 3400), 0.012), T, 0.035, rng.uniform(-0.7, 0.7))
C.add("brilho", fade(shimmer(2.6), 0.2, 0.6), 159.3, 0.06, 0)
C.add("ar", whoosh(0.5, 1400, 400, 1.6), 164.6, 0.08, 0.6)
racha(C, 168.0, 0.4)
C.add("ar", whoosh(0.7, 2400, 800, 1.6), 170.8, 0.14, 0.6)
passos(C, 169.9, 172, 0.09, 0.05, 0.2)
for T, pan in [(175.54, 0.0), (176.42, 0.3), (177.46, 0.6)]:
    pop_txt(C, T, 0.1, pan)
    C.add("brilho", ping(0.22), T + 0.32, 0.07, pan)
solda(C, 180.18, 0.3)
pingo(C, 185.1, 0.3, 0.3)
cobre_ouro(C, 185.36, 186.09, 0.3)
C.fecha()

# ---------- 3 SIM ----------
C = Cap(186.0, 236.2, 5)
amb_ruido(C, 186.1, 236, 200, 800, 0.018)
C.add("ar", whoosh(0.5, 2600, 500, 1.4), 186.1, 0.18, 0)
pop_txt(C, 186.57, 0.14, -0.5)
passos(C, 190.7, 191.7, 0.24, 0.08, 0.6)
pop_txt(C, 193.53, 0.12, 0.1)
x = bp(noise(2.9), 300, 900) * np.linspace(0.1, 1, int(2.9 * SR))
C.add("gesto", fade(x / np.max(np.abs(x)), 0.1, 0.05), 194.95, 0.08, -0.1)
C.add("gesto", stridulate(2.8, 16, 44, 700), 195.0, 0.05, -0.1)
racha(C, 199.0, 0.1)
for i, T in enumerate([202.89, 203.77, 204.41, 205.13, 208.57, 209.13, 209.93, 210.81]):
    C.add("golpe", chitin(rng.uniform(420, 640)), T + 0.28, 0.32, 0.1 + i * 0.02)
C.add("gesto", lapis(0.4), 206.4, 0.06, 0.6)
C.add("gesto", borracha(0.4, 700, 200), 215.3, 0.1, 0)
C.add("brilho", ping(0.3), 215.75, 0.12, 0)
pop_txt(C, 217.05, 0.1, -0.4)
for i, T in enumerate([219.6, 219.85, 220.1, 220.35, 220.6, 220.85]):
    C.add("brilho", ping(0.14), T + 0.55, 0.05, -0.3)
pop_txt(C, 229.61, 0.1, -0.1)
solda(C, 232.65, -0.3)
C.add("gesto", squish(800, 300, 0.2), 233.6, 0.12, 0.3)
C.add("gesto", crunch(0.1, 12), 233.95, 0.14, 0.3)
pingo(C, 235.1, -0.3, 0.3)
cobre_ouro(C, 235.36, 236.09, -0.3)
C.fecha()

# ---------- 4 VOZ ----------
C = Cap(236.0, 289.8, 6)
amb_ruido(C, 236.1, 289.6, 80, 300, 0.05)
C.add("ar", whoosh(0.5, 2600, 500, 1.4), 236.1, 0.18, 0)
pop_txt(C, 236.81, 0.14, -0.5)
for i, T in enumerate([240.17, 241.77, 243.77]):
    C.add("gesto", growl(0.5, 130, 170, 0.1 * i), T, 0.1, 0.5)
    C.add("ar", whoosh(0.4, 800, 2600, 2.0), T, 0.1, 0.2)
    baque(C, T + 0.45, 0.24, -0.2, 1.0)
racha(C, 252.0, -0.1)
pop_txt(C, 253.94, 0.1)
for T in np.arange(255.0, 259.1, 0.45):
    C.add("gesto", fade(sweep_noise(0.42, 3000, 5200), 0.02, 0.05), T, 0.05, 0.3)
C.add("gesto", snap(4200), 259.14 + FRAME, 0.3, 0.3)
C.add("gesto", latao(0.4, 1600, 0.1), 259.3, 0.1, 0.3)
pop_txt(C, 260.34, 0.08, 0.3)
C.add("gesto", boing(200, 0.34), 265.5, 0.2, -0.3)
C.add("gesto", boing(260, 0.3), 266.2, 0.14, -0.3)
baque(C, 269.55, 0.2, 0.1, 1.1)
C.add("gesto", boing(240, 0.3), 272.82, 0.16, 0.2)
C.add("gesto", lapis(1.6), 280.0, 0.09, 0.3)
pop_txt(C, 283.0, 0.1, 0.3)
C.add("gesto", squish(300, 700, 0.3), 280.3, 0.08, 0.6)
solda(C, 286.34, 0.2)
pingo(C, 288.65, 0.2, 0.3)
cobre_ouro(C, 288.93, 289.66, 0.2)
C.fecha()

# ---------- 5 PROMESSAS ----------
C = Cap(289.6, 349.4, 7)
amb_ruido(C, 289.7, 349.2, 400, 1800, 0.012)
C.add("ar", whoosh(0.5, 2600, 500, 1.4), 289.7, 0.18, 0)
pop_txt(C, 290.42, 0.14, -0.5)
C.add("gesto", alarme(1.36), 294.68, 0.1, 0.5)
C.add("golpe", chitin(700), 296.02, 0.4, 0.5)
pop_txt(C, 297.14, 0.1, 0.1)
pop_txt(C, 298.9, 0.1, 0.5)
for i, T in enumerate([305.45, 305.93, 306.57, 307.13, 307.69]):
    C.add("gesto", chitin(rng.uniform(500, 800)), T + 0.42, 0.18, 0.1)
racha(C, 309.0, -0.5)
C.add("gesto", lapis(0.8), 303.2, 0.05, 0.5)
for T in np.arange(312.73, 314.5, 0.08):
    C.add("gesto", tick(rng.uniform(800, 1500), 0.02), T, 0.05, rng.uniform(-0.8, 0.8))
for i, T in enumerate([322.81, 323.21, 323.45, 324.17, 324.6, 324.97, 325.13, 325.93, 326.3, 326.65, 327.29, 327.69]):
    C.add("gesto", latao(0.2, rng.uniform(1400, 2100), 0.05), T + 0.24, 0.07, 0.1 + i * 0.05)
for T, pan in [(333.3, -0.2), (335.1, 0.15), (337.7, 0.55)]:
    C.add("gesto", boing(300, 0.2), T + 0.05, 0.1, pan)
for T, pan in [(333.53, -0.2), (335.37, 0.15), (337.97, 0.55)]:
    C.add("brilho", ping(0.2), T + 1.2, 0.08, pan)
baque(C, 340.49, 0.3, 0, 1.2)
for i in range(32):
    C.add("gesto", chitin(rng.uniform(760, 1100)), 341.5 + i * (347.2 - 341.5) / 32 + 0.22, 0.12, rng.uniform(0, 0.7))
solda(C, 345.61, -0.6)
pingo(C, 348.35, -0.6, 0.3)
cobre_ouro(C, 348.6, 349.32, -0.6)
C.fecha()

# ---------- 6 EVITAR ----------
C = Cap(349.2, 400.0, 8)
amb_grilos(C, 349.4, 399.9, 0.08)
amb_ruido(C, 349.4, 399.9, 90, 260, 0.05)
C.add("ar", whoosh(0.5, 2600, 500, 1.4), 349.4, 0.18, 0)
pop_txt(C, 349.8, 0.14, -0.5)
C.add("gesto", bzz(1.8), 353.2, 0.08, 0.1)
C.add("gesto", stridulate(0.7, 8, 12, 300), 355.3, 0.1, 0.4)
C.add("gesto", growl(0.6, 120, 160, 0.3), 355.96, 0.1, 0.4)
pop_txt(C, 357.08, 0.12, 0.7)
C.add("ar", whoosh(0.9, 500, 1500, 1.4), 363.5, 0.06, -0.3)
for i, T in enumerate([366.0, 366.6, 367.2, 367.8, 368.4, 369.0]):
    C.add("gesto", pop(900 + i * 40, 1500 + i * 60, 0.06), T + 0.46, 0.14, 0.3)
C.add("golpe", latao(0.5, 300, 0.12), 369.35, 0.5, -0.4)
baque(C, 369.32, 0.3, -0.4, 1.0)
for i, T in enumerate([373.2, 376.7, 380.8]):
    C.add("golpe", growl(0.9 + i * 0.2, 90 - i * 12, 150 - i * 20, 0.2 * i), T, 0.2 + i * 0.05, 0.5)
    baque(C, T, 0.18 + i * 0.08, 0.5, 0.7 - i * 0.1)
racha(C, 373.0, -0.3)
for i, T in enumerate([388.44, 389.72, 390.92]):
    pop_txt(C, T, 0.14, -0.4 + i * 0.2)
    C.add("gesto", squish(700 - i * 100, 200, 0.16), T + 0.1, 0.12, 0.6)
    passos(C, T, T + 0.5, 0.11, 0.06, -0.4 + i * 0.2)
solda(C, 395.4, -0.1)
for i, T in enumerate([396.0, 396.36, 396.76, 397.08, 397.4]):
    C.add("gesto", latao(0.16, 2000 + i * 90, 0.04), T + 0.34, 0.08, 0.4)
C.add("gota", bolha(180, 620, 0.16), 399.42, 0.4, 0)
cobre_ouro(C, 399.2, 399.9)
C.fecha()

# ---------- 7 APROVAÇÃO ----------
C = Cap(399.8, 448.5, 9)
amb_ruido(C, 399.9, 448.3, 100, 400, 0.03)
C.add("ar", whoosh(0.6, 2600, 500, 1.4), 399.9, 0.16, 0)
pop_txt(C, 400.28, 0.14, -0.5)
for i in range(6):
    C.add("gesto", pop(500 + i * 30, 300, 0.05), 403.72 + i * 0.22, 0.06, -0.8 + i * 0.3)
C.add("ar", whoosh(0.3, 600, 3000, 2.4), 407.85, 0.14, 0.2)
for T in [409.1, 409.9, 410.4]:
    C.add("gesto", tick(2400, 0.014), T, 0.1, 0.3)
pop_txt(C, 410.76, 0.1, -0.5)
pop_txt(C, 411.64, 0.1, -0.5)
for i in range(6):
    C.add("gesto", chitin(rng.uniform(700, 1000)), 420.81 + i * 0.42 + 0.2, 0.16, -0.3)
C.add("gesto", stridulate(2.2, 6, 16, 900), 424.1, 0.03, -0.3)
for T in [430.97, 431.03, 431.08, 431.14]:
    C.add("ar", whoosh(0.2, 1400, 4000, 2.6), T, 0.1, rng.uniform(-0.8, 0.8))
baque(C, 431.2, 0.5, 0.2, 0.8)
racha(C, 431.0, 0.2)
C.add("gesto", lapis(1.3), 438.49, 0.08, 0.1)
pop_txt(C, 439.85, 0.09, 0.4)
pop_txt(C, 440.81, 0.09, 0.5)
solda(C, 442.33, -0.5)
for T in [443.75, 444.55]:
    C.add("gesto", squish(900, 500, 0.08), T + 0.55, 0.08, 0.5)
C.add("golpe", chitin(560), 446.3, 0.3, 0.6)
cobre_ouro(C, 447.85, 448.4)
C.fecha()

# ---------- REVISÃO ----------
C = Cap(448.3, 497.2, 10)
amb_grilos(C, 448.5, 477.5, 0.08)
C.add("ar", whoosh(0.6, 2600, 500, 1.4), 448.45, 0.16, 0)
for i, T in enumerate([450.89, 452.57, 453.53, 454.97, 456.01, 457.37, 458.33]):
    C.add("brilho", ping(0.36), T + FRAME, 0.1, -0.8 + i * 0.27)
    pop_txt(C, T, 0.08, -0.8 + i * 0.27)
for T, pan in [(462.09, -0.5), (463.93, 0.5), (464.65, -0.5), (465.45, 0.5)]:
    baque(C, T + 0.24, 0.2, pan, 1.0)
    C.add("gesto", snap(3000), T + 0.3, 0.14, pan)
pop_txt(C, 466.49, 0.12)
for T in [468.33, 468.89, 469.85, 470.81, 471.93, 473.13]:
    C.add("gesto", chitin(rng.uniform(800, 1000)), T + 0.3, 0.16, 0.2)
C.add("gesto", squish(800, 400, 0.12), 474.9, 0.1, 0.2)
C.add("gesto", snap(3200), 476.85, 0.14, 0.2)
for T, pan in [(482.18, -0.5), (483.94, 0.3), (485.46, 0.5)]:
    C.add("brilho", ping(0.4), T + FRAME, 0.12, pan)
    C.add("gota", bolha(300, 1400, 0.1), T + 1.1, 0.24, 0)
amb_ruido(C, 478, 497, 1000, 4000, 0.008)
C.add("gesto", pop(240, 900, 0.09), 490.82, 0.5, -0.2)
for i, T in enumerate([491.3, 492.0, 492.6, 493.2, 493.7, 494.2, 494.5, 494.75, 495.06, 495.3, 495.55, 495.8, 496.05, 496.3, 496.55, 496.8]):
    C.add("gota", bolha(240 + i * 26, 900 + i * 90, 0.09), T + 0.42, 0.2 + i * 0.012, -0.2)
C.add("brilho", fade(shimmer(3.0), 0.5, 0.8), 494.3, 0.07, 0)
C.fecha()

# ---------- FECHAMENTO ----------
C = Cap(497.1, 521.25, 11)
amb_ruido(C, 497.2, 521.2, 1000, 4000, 0.008)
for i in range(7):
    C.add("gesto", latao(0.14, 1100 + i * 90, 0.04), 498.3 + i * 0.09, 0.05, -0.4 + i * 0.13)
for i in range(7):
    C.add("gesto", latao(0.26, rng.uniform(900, 1700), 0.07), 501.0 + i * 0.08, 0.1, -0.8 + i * 0.26)
baque(C, 501.3, 0.16, 0, 1.2)
for i in range(7):
    C.add("gesto", pop(560 * 1.09 ** i, 1000 * 1.09 ** i, 0.05), 502.3 + i * 0.05, 0.08, -0.7 + i * 0.22)
C.add("brilho", ping(0.5), 503.46, 0.14, -0.3)
C.add("ar", whoosh(0.5, 1800, 500, 1.6), 503.9, 0.06, 0)
C.add("brilho", ping(0.5), 505.54, 0.12, 0)
for i in range(8):
    C.add("gesto", pop(800 + i * 30, 1200 + i * 40, 0.05), 511.5 + i * 0.3, 0.06, 0.4 + (i % 3) * 0.15)
C.add("gesto", squish(400, 900, 0.1), 512.9, 0.08, -0.3)
C.add("gesto", pop(500, 1300, 0.08), 516.18, 0.12)
passos(C, 517.0, 518.3, 0.2, 0.06, 0.6)
C.add("brilho", fade(shimmer(2.0), 0.3, 0.8), 518.9, 0.08, 0.2)
C.add("brilho", ping(0.7), 518.95, 0.12, 0.3)
C.fecha()

# master dos efeitos: limitador suave; o nível final é decidido no <audio>
pico = float(np.max(np.abs(saida)))
mix = np.tanh(saida / pico * 1.2) / np.tanh(1.2) * 10 ** (-3 / 20)
mix = mix[: int(TOTAL * SR)]
tail = int(0.02 * SR)
mix[-tail:] *= np.linspace(1, 0, tail)[:, None]
K._salvar(ROOT / "assets" / "sfx_mix.wav", mix)
print({"pico_antes": round(pico, 3), "rms_db": round(float(20 * np.log10(np.sqrt(np.mean(mix ** 2)))), 2)})
