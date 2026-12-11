"""Partitura do gato e da estrela: cada som tem uma causa na tela.
Tempos saem das pistas de compositions/s1..s5 (inicio de cada cena: 0, 1.2, 2.0, 3.1, 3.9)."""
from pathlib import Path

from kutz_som import *

iniciar(5.0)
ROOT = Path(__file__).resolve().parent.parent

ambiente = Bus()
voz = Bus()
ar = Bus()
gesto = Bus()
golpes = Bus()
metal = Bus()
brilho = Bus()
ui = Bus()


def varrer(bus, x, at, gain, p0, p1):
    """Pan que anda do p0 ao p1 durante o som, para acompanhar quem cruza a tela."""
    i = int(round(at * SR))
    n = min(len(x), len(bus.b) - i)
    th = (np.linspace(p0, p1, n) + 1) * np.pi / 4
    bus.b[i : i + n, 0] += x[:n] * gain * np.cos(th)
    bus.b[i : i + n, 1] += x[:n] * gain * np.sin(th)


def miado(d, f0, f1, vib=7.0):
    """Dente de serra com vibrato passando por dois formantes: gato gritando."""
    t = t_axis(d)
    f = f0 * (f1 / f0) ** (t / d) * (1 + 0.035 * np.sin(2 * np.pi * vib * t))
    fase = np.cumsum(f) / SR
    saw = 2 * (fase % 1) - 1
    x = bp(saw, 700, 1500) * 1.0 + bp(saw, 2200, 3600) * 0.45
    return fade(x / (np.max(np.abs(x)) + 1e-9), 0.03, 0.05)


def apito(d, f0, f1):
    """Apito de embolo descendo: a queda de desenho animado."""
    t = t_axis(d)
    f = f0 * (f1 / f0) ** ((t / d) ** 1.25) * (1 + 0.012 * np.sin(2 * np.pi * 11 * t))
    fase = np.cumsum(f) / SR
    x = np.sin(2 * np.pi * fase) + 0.22 * np.sin(4 * np.pi * fase)
    x = x + 0.04 * bp(noise(d), 800, 4000)
    return fade(x / np.max(np.abs(x)), 0.02, 0.03)


def latao(d, base, tau=0.16):
    """Tampa de lata: parciais inarmonicas, ataque seco."""
    t = t_axis(d)
    x = sum(a * np.sin(2 * np.pi * base * r * t) * np.exp(-t / (tau / r ** 0.5)) for r, a in [(1, 1), (1.47, 0.8), (2.09, 0.7), (2.74, 0.5), (3.61, 0.35)])
    x = x + 0.5 * bp(noise(d), 1800, 6000) * np.exp(-t / 0.012)
    return fade(x / np.max(np.abs(x)), 0.0005, 0.02)


# noite: grilos o filme todo, mais baixos no vazio ciano
noite = crickets(5.0)
env_n = np.ones(len(ambiente.b))
a, b = int(3.1 * SR), int(3.92 * SR)
env_n[a:b] = 0.12
env_n[b:] = np.linspace(0.12, 1.0, len(env_n) - b)
ambiente.b[: len(noite)] += noite[: len(ambiente.b)] * env_n[: len(noite), None] * 0.22

# CENA 1 (0-1.2): a estrela risca o ceu da esquerda para a direita
varrer(ar, whoosh(1.05, 900, 3400, 1.6), 0.16, 0.34, -0.9, 0.95)
varrer(brilho, shimmer(1.0), 0.18, 0.1, -0.9, 0.9)
ui.add(pop(780, 210), 0.10 + FRAME, 0.28, 0.1)
ui.add(pop(1060, 270), 0.17 + FRAME, 0.22, 0.1)
gesto.add(tick(2400, 0.016), 0.36 + FRAME, 0.32, -0.5)  # orelha levanta
gesto.add(tick(3100, 0.012), 0.40 + FRAME, 0.24, -0.5)
ui.add(pop(640, 1300, 0.07), 0.84 + FRAME, 0.3, -0.5)  # olhos arregalam
ar.add(whoosh(0.14, 700, 3600, 2.4), 1.08, 0.3, -0.3)  # empurra para o close

# CENA 2 (1.2-2.0): sete coracoes, cada um um tom acima; queixo batendo; salto
ui.add(pop(820, 210), 1.25 + FRAME, 0.28, 0.4)
ui.add(pop(1120, 280), 1.31 + FRAME, 0.22, 0.4)
for i in range(7):
    at = 1.2 + 0.16 + i * 0.045 + 0.05
    pan = 0.2 + i * 0.08
    ui.add(pop(620 * 1.122 ** i, 1240 * 1.122 ** i, 0.06), at, 0.3, pan)
    brilho.add(ping(0.16), at, 0.035, pan)
for k, at in enumerate(np.arange(1.42, 1.66, 0.068)):
    gesto.add(tick(rng.uniform(2600, 3400), 0.012), at, 0.3, -0.25)  # chatter do gato
voz.add(miado(0.26, 880, 1040, 15), 1.42, 0.05, -0.25)
gesto.add(squish(240, 120, 0.12), 1.64, 0.3, -0.3)  # agacha
ar.add(riser(0.18, 260, 2400), 1.63, 0.34, -0.2)
golpes.add(boing(190, 0.34), 1.8 + FRAME, 0.62, -0.2)  # dispara
ar.add(whoosh(0.22, 900, 5200, 2.2), 1.8, 0.5, 0.3)
golpes.add(debris(0.3, 9), 1.82, 0.16, -0.2)

# CENA 3 (2.0-3.1): pega, a estrela foge, a iris fecha, silencio, cai
ar.add(whoosh(0.34, 2600, 500, 1.4), 2.0, 0.3, -0.3)
brilho.add(fade(shimmer(0.42), 0.1, 0.04), 2.0, 0.2, 0.6)
gesto.add(snap(3200), 2.32 + FRAME, 0.24, 0.4)  # garras fecham no ar
varrer(ar, whoosh(0.22, 1400, 7600, 2.4), 2.38, 0.56, 0.5, 1.0)  # a estrela foge
brilho.add(zap(0.14), 2.38 + FRAME, 0.14, 0.8)
golpes.add(nuvem_grave(0.28, 420, 70), 2.46, 0.3, 0.3)  # iris fecha
# olha para a camera: quase nada, so a piscada
gesto.add(tick(1500, 0.012), 2.78 + FRAME, 0.34, 0.1)
gesto.add(tick(1200, 0.012), 2.84 + FRAME, 0.26, 0.1)
brilho.add(ping(0.3), 2.98 + FRAME, 0.14, 0.92)
ui.add(pop(1100, 420, 0.1), 2.86 + FRAME, 0.28, 0.1)  # entende

# CENA 4 (3.1-3.9): a queda, com o apito comecando no instante em que ele despenca
melodia = apito(1.0, 1560, 210)
varrer(voz, melodia, 2.9, 0.2, 0.1, 0.1)
voz.add(miado(0.74, 1120, 640), 3.14, 0.36, 0.1)
vento = sweep_noise(0.8, 500, 2400, 1.2)
ar.add(fade(vento, 0.12, 0.03), 3.1, 0.56, 0)
for at, pan in [(3.34, 0.5), (3.52, -0.4), (3.68, 0.7)]:
    gesto.add(chitin(rng.uniform(1100, 1500)), at, 0.16, pan)  # telhas batendo no ar

# CENA 5 (3.9-5.0): pancada, texto no mesmo quadro, coracao, alma, tampa, estrela
T = 3.92 + FRAME
golpes.add(impact(1.5, 560, 0.72), T, 1.0, -0.1)
golpes.add(crunch(0.16, 26), T, 0.5, -0.1)
golpes.add(debris(0.6, 18), T + 0.03, 0.26, -0.1)
ui.add(pop(760, 200), T, 0.3, 0)
ui.add(pop(1040, 260), T + 0.05, 0.24, 0)
gesto.add(snap(4200), 4.12 + FRAME, 0.22, 0.3)  # coracao quebra
ui.add(pop(1400, 300, 0.2), 4.2 + FRAME, 0.14, 0.34)  # metades caindo
metal.add(latao(0.5, 620), 4.4 + FRAME, 0.42, 0.55)  # tampa bate
metal.add(latao(0.34, 690), 4.64 + FRAME, 0.26, 0.6)
for k in range(5):
    metal.add(latao(0.05, 900 + k * 140, 0.03), 4.72 + k * 0.045, 0.1 * (1 - k / 6), 0.6)
for i, at in enumerate(np.linspace(4.14, 4.9, 6)):
    brilho.add(ping(0.34), at, 0.07, 0.1 + i * 0.07)  # a alma subindo, nota a nota
brilho.add(fade(shimmer(0.78), 0.12, 0.2), 4.2, 0.1, 0.3)
for at in [4.1, 4.3, 4.5]:
    gesto.add(tick(4400, 0.01), at, 0.1, -0.1)  # estrelinhas girando
ui.add(pop(520, 760, 0.06), 4.66 + FRAME, 0.22, -0.1)  # olho abre
brilho.add(ping(0.3), 4.74 + FRAME, 0.22, 0.85)  # la em cima, a estrela pisca

stems = {
    "ambiente": ambiente.b,
    "voz": reverb(voz.b, 0.14),
    "ar": reverb(ar.b, 0.1),
    "gesto": reverb(gesto.b, 0.08),
    "golpes": reverb(golpes.b, 0.32),
    "metal": reverb(metal.b, 0.26),
    "brilho": reverb(brilho.b, 0.5),
    "texto_pops": reverb(ui.b, 0.14),
}
masterizar(stems, ROOT / "assets" / "sfx_mix.wav", ROOT / "sound" / "stems", drive=1.5)
