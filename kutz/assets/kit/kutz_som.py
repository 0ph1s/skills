"""Sintese de efeitos sonoros do estilo kutz, so com numpy e scipy.

Uso: novo_projeto.py copia este arquivo para sound/ do projeto. Em sound/gerar_sons.py:
    from kutz_som import *
    iniciar(4.0)
    golpes = Bus()
    golpes.add(impact(1.0), 1.98 + FRAME, 1.0, 0)
    masterizar({"golpes": reverb(golpes.b, 0.32)}, "assets/sfx_mix.wav", "sound/stems")
Semente fixa: rodar de novo gera exatamente o mesmo audio.
Filme com mais de 1 minuto: use Mixagem e capitulos (veja o fim do arquivo), para nao segurar o filme inteiro na memoria.
"""
from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, sosfilt

SR = 48000
DUR = 4.0
FRAME = 1 / 30
rng = np.random.default_rng(20261105)


def iniciar(dur, seed=20261105):
    """Define a duracao do filme e a semente. Chame antes de criar qualquer Bus."""
    global DUR
    DUR = float(dur)
    rng.bit_generator.state = np.random.default_rng(seed).bit_generator.state


# ---------- utilitarios ----------
def t_axis(d):
    return np.arange(int(d * SR)) / SR


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, min(hi, SR / 2 - 100)], "band", fs=SR, output="sos"), x)


def lp(x, f, order=2):
    return sosfilt(butter(order, f, "low", fs=SR, output="sos"), x)


def hp(x, f, order=2):
    return sosfilt(butter(order, f, "high", fs=SR, output="sos"), x)


def noise(d):
    return rng.standard_normal(int(d * SR))


def exp_env(d, tau):
    return np.exp(-t_axis(d) / tau)


def fade(x, a=0.002, b=0.005):
    x = x.copy()
    na, nb = int(a * SR), int(b * SR)
    if na:
        x[:na] *= np.linspace(0, 1, na)
    if nb:
        x[-nb:] *= np.linspace(1, 0, nb)
    return x


def sweep_noise(d, f0, f1, q=2.2):
    """Ruido por um filtro de estado variavel com centro que anda (o miolo do whoosh)."""
    x = noise(d)
    n = len(x)
    fc = f0 * (f1 / f0) ** np.linspace(0, 1, n)
    g = 2 * np.sin(np.pi * np.minimum(fc, SR / 6.5) / SR)
    k = 1 / q
    y = np.zeros(n)
    lo = ba = 0.0
    for i in range(n):
        hi_ = x[i] - lo - k * ba
        ba += g[i] * hi_
        lo += g[i] * ba
        y[i] = ba
    return y / (np.max(np.abs(y)) + 1e-9)


class Bus:
    def __init__(self):
        self.b = np.zeros((int(SR * DUR), 2), dtype=np.float32)

    def add(self, x, at, gain=1.0, pan=0.0):
        """pan -1..1 com lei de potencia constante"""
        N = len(self.b)
        i = int(round(at * SR))
        if i >= N or i + len(x) <= 0:
            return
        if i < 0:
            x = x[-i:]
            i = 0
        x = x[: N - i]
        th = (pan + 1) * np.pi / 4
        self.b[i : i + len(x), 0] += x * gain * np.cos(th)
        self.b[i : i + len(x), 1] += x * gain * np.sin(th)


# ---------- sons ----------
def tick(freq=3400, d=0.012):
    x = bp(noise(d), freq * 0.6, freq * 1.5) * exp_env(d, d / 3.2)
    x += 0.5 * np.sin(2 * np.pi * freq * 0.55 * t_axis(d)) * exp_env(d, d / 4)
    return fade(x, 0.0003, 0.002) * 1.4


def chitin(base=2100, d=0.075):
    """Clique seco de carapaca: parciais inarmonicas curtissimas."""
    t = t_axis(d)
    x = np.zeros(len(t))
    for r, a, tau in [(1, 1, 0.016), (1.47, 0.8, 0.012), (2.31, 0.6, 0.008), (3.13, 0.45, 0.006), (4.77, 0.3, 0.004)]:
        x += a * np.sin(2 * np.pi * base * r * t + rng.uniform(0, 6)) * np.exp(-t / tau)
    x += 0.8 * hp(noise(d), 3000) * np.exp(-t / 0.003)
    return fade(x, 0.0002, 0.004) * 0.6


def snap(base=2100):
    """Mandibula abrindo-fechando: um estalo com mini-eco de corpo."""
    a = chitin(base)
    b = chitin(base * 0.72) * 0.5
    x = np.zeros(int(0.13 * SR))
    x[: len(a)] += a
    k = int(0.009 * SR)
    x[k : k + len(b)] += b
    t = t_axis(0.13)
    x += 0.5 * np.sin(2 * np.pi * 240 * t * (1 - t * 2)) * np.exp(-t / 0.018)
    return fade(x, 0.0002, 0.01)


def pop(f0=880, f1=210, d=0.09):
    t = t_axis(d)
    f = f1 + (f0 - f1) * np.exp(-t / 0.014)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.024)
    x += 0.2 * bp(noise(d), 1500, 6000) * np.exp(-t / 0.004)
    return fade(x, 0.0005, 0.01)


def whoosh(d, f0, f1, curve=1.6, q=1.8):
    x = sweep_noise(d, f0, f1, q)
    p = np.linspace(0, 1, len(x))
    env = np.sin(np.pi * p ** curve) ** 1.5
    return fade(x * env, 0.002, 0.01)


def riser(d, f0, f1):
    x = sweep_noise(d, f0, f1, 2.6)
    env = np.linspace(0, 1, len(x)) ** 2.4
    return fade(x * env, 0.001, 0.0015)


def impact(strength=1.0, base=1180, pitch=1.0):
    d = 0.75
    t = t_axis(d)
    f = (42 + 110 * np.exp(-t / 0.035)) * pitch
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.17)
    punch = np.sin(2 * np.pi * np.cumsum(210 * np.exp(-t / 0.02) + 90) / SR) * np.exp(-t / 0.05)
    crack = bp(noise(d), 700, 5200) * np.exp(-t / 0.018)
    air = hp(noise(d), 4500) * np.exp(-t / 0.007)
    modes = np.zeros(len(t))
    for r, a, tau in [(1, 1, 0.09), (1.34, 0.8, 0.07), (1.93, 0.75, 0.05), (2.71, 0.5, 0.035), (3.9, 0.35, 0.02), (5.3, 0.2, 0.012)]:
        modes += a * np.sin(2 * np.pi * base * pitch * r * t + rng.uniform(0, 6)) * np.exp(-t / tau)
    x = 1.25 * sub + 0.75 * punch + 0.9 * crack + 0.5 * air + 0.42 * modes
    return fade(np.tanh(x * 1.5 * strength) * 0.95, 0.0002, 0.03)


def debris(d=0.5, n=14):
    x = np.zeros(int(d * SR))
    for _ in range(n):
        q = rng.uniform(0, 1) ** 1.5
        i = int(q * (len(x) - 900))
        g = tick(rng.uniform(2200, 7000), rng.uniform(0.005, 0.014)) * (1 - q) ** 1.5 * rng.uniform(0.3, 1)
        x[i : i + len(g)] += g
    return x


def stridulate(d, rate0, rate1, base=3800):
    """Rangido de formiga: trem de micro-cliques (formigas chiam assim de verdade)."""
    x = np.zeros(int(d * SR))
    rates = np.linspace(rate0, rate1, len(x))
    phase = np.cumsum(rates) / SR
    idx = np.nonzero(np.diff(np.floor(phase)) > 0)[0]
    for i in idx:
        g = tick(base * rng.uniform(0.82, 1.2), rng.uniform(0.003, 0.006)) * rng.uniform(0.45, 1)
        e = min(i + len(g), len(x))
        x[i:e] += g[: e - i]
    return x


def growl(d, f0, f1, seed_ph=0.0):
    t = t_axis(d)
    jitter = lp(rng.standard_normal(len(t)), 22) * 110
    f = np.linspace(f0, f1, len(t)) * (1 + 0.1 * np.tanh(jitter))
    ph = np.cumsum(f) / SR + seed_ph
    saw = 2 * (ph % 1) - 1
    am = 0.62 + 0.38 * np.sin(2 * np.pi * 31 * t + seed_ph * 6)
    x = bp(saw, 150, 520) * 1.1 + bp(saw, 780, 1500) * 0.6 + bp(saw, 2000, 3400) * 0.2
    x = np.tanh(x * 2.6) * am
    env = np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.05)
    return x * env


def zap(d):
    t = t_axis(d)
    gate = (lp(rng.standard_normal(len(t)), 300) > -0.003).astype(float)
    x = bp(noise(d), 1400, 8000) * lp(gate, 2400)
    ph = np.cumsum(118 + 12 * np.sin(2 * np.pi * 9 * t)) / SR
    x += 0.38 * bp(2 * (ph % 1) - 1, 200, 2800)
    env = np.minimum(1, t / 0.006) * np.minimum(1, (d - t) / 0.02)
    return x * env


def crickets(d):
    t = t_axis(d)
    out = np.zeros((len(t), 2))
    for f, rate, chirp, ph, pan in [(4620, 27, 2.6, 0.2, -0.65), (5210, 33, 3.3, 1.7, 0.55), (3990, 24, 2.1, 3.1, 0.15)]:
        c = (0.5 + 0.5 * np.sin(2 * np.pi * rate * t)) ** 2
        pat = np.clip(np.sin(2 * np.pi * chirp * t + ph) * 3, 0, 1)
        y = np.sin(2 * np.pi * f * t) * c * pat
        th = (pan + 1) * np.pi / 4
        out[:, 0] += y * np.cos(th)
        out[:, 1] += y * np.sin(th)
    return out


def shimmer(d):
    """Brilho da migalha: nuvem fina de parciais agudas."""
    t = t_axis(d)
    x = np.zeros(len(t))
    for f in (2637, 3136, 3951, 5274, 6272, 7902):
        x += np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * (0.5 + 0.5 * np.sin(2 * np.pi * rng.uniform(3, 11) * t + rng.uniform(0, 6)))
    return x / 6


def pad(d):
    """Calor do sol: acorde aberto, sem batida."""
    t = t_axis(d)
    x = np.zeros(len(t))
    for f, a in [(110, 0.7), (164.81, 0.65), (220, 0.75), (277.18, 0.55), (329.63, 0.6), (440, 0.35), (659.25, 0.2), (880, 0.1)]:
        for det in (0.998, 1.002):
            x += a * np.sin(2 * np.pi * f * det * t + rng.uniform(0, 6))
    x = lp(x, 2400)
    env = np.minimum(1, t / 0.2) ** 1.5 * np.minimum(1, (d - t) / 0.03)
    return x * env / 6


def ping(d=0.5):
    """O 'ping' da formiga virando estrelinha la longe."""
    t = t_axis(d)
    x = np.zeros(len(t))
    glide = 1 + 0.03 * (1 - np.exp(-t / 0.03))
    for f, a, tau in [(2093, 1, 0.16), (3136, 0.75, 0.13), (4186, 0.6, 0.1), (5274, 0.42, 0.08), (7040, 0.28, 0.06), (9397, 0.18, 0.04)]:
        x += a * np.sin(2 * np.pi * np.cumsum(f * glide) / SR) * np.exp(-t / tau)
    return fade(x / 2.4, 0.0006, 0.01)


def crunch(d=0.14, n=22):
    x = np.zeros(int(d * SR))
    for _ in range(n):
        i = int(rng.uniform(0, 1) ** 1.3 * (len(x) - 1000))
        g = bp(noise(0.012), rng.uniform(1200, 3000), rng.uniform(4000, 9000)) * exp_env(0.012, 0.003) * rng.uniform(0.3, 1)
        x[i : i + len(g)] += g
    return x * 1.4


def bolha(f0=260, f1=1100, d=0.07):
    """Bolha estourando: seno que sobe rapido."""
    t = t_axis(d)
    f = f0 * (f1 / f0) ** (t / d)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 0.7
    return fade(x, 0.001, 0.004)


def squish(f0=520, f1=170, d=0.1):
    """Coisa molhada se mexendo: tentaculo, geleia, lama."""
    t = t_axis(d)
    f = f1 + (f0 - f1) * np.exp(-t / (d * 0.3))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (d * 0.4))
    x += 0.45 * bp(noise(d), 500, 3000) * np.exp(-t / (d * 0.22))
    return fade(x, 0.001, 0.006)


def borracha(d, f0, f1):
    """Borracha esticando: dente de serra num filtro, sobe de tom e treme."""
    t = t_axis(d)
    f = f0 * (f1 / f0) ** (t / d) * (1 + 0.025 * np.sin(2 * np.pi * 27 * t))
    y = 2 * ((np.cumsum(f) / SR) % 1) - 1
    x = bp(y, 300, 3200) * np.minimum(1, t / 0.02) * np.minimum(1, (d - t) / 0.01)
    return x * 0.7


def boing(f0=210, d=0.45):
    """Mola soltando: vibrato largo que acalma."""
    t = t_axis(d)
    f = f0 * (1 + 0.42 * np.exp(-t / 0.12) * np.sin(2 * np.pi * 15 * t))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.14)
    x += 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.07)
    return fade(x, 0.001, 0.01)


def nuvem_grave(d, f0=90, f1=520):
    """Massa grande cobrindo tudo: fumaca, tinta, avalanche."""
    x = lp(sweep_noise(d, f0, f1, 0.9), 1400)
    p = np.linspace(0, 1, len(x))
    return fade(x * np.sin(np.pi * p ** 0.6) ** 1.2, 0.004, 0.02)


# ---------- reverb e master ----------
_ir = None


def reverb(b, send):
    """Reverb curto para colar tudo no mesmo espaco."""
    global _ir
    if _ir is None:
        t = t_axis(0.55)
        ir = rng.standard_normal(len(t)) * np.exp(-t / 0.13)
        ir = hp(lp(ir, 5200), 260)
        _ir = ir / np.sqrt(np.sum(ir ** 2))
    N = len(b)
    wet = np.stack([fftconvolve(b[:, ch], np.roll(_ir, ch * 37))[:N] for ch in range(2)], axis=1)
    return b + wet * send


def _salvar(path, x):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    wavfile.write(path, SR, (np.clip(x, -1, 1) * 32767).astype(np.int16))


def masterizar(stems, saida, pasta_stems=None, pico_db=-3.4, drive=1.35):
    """Soma as faixas, passa por um limitador suave e salva sem clique no fim.
    drive maior comprime mais e sobe o volume geral. O pico de amostra fica em pico_db, mas o pico real
    (truePeakDb) sobe junto. Medir: `hyperframes audio assets/sfx_mix.wav --json`, sem precisar renderizar.
    Mire entre -16 e -14 LUFS. Comece com o padrao 1,35: no filme do gato, 1,5 deu -14,9 e 2,5 deu -12 LUFS."""
    mix = sum(stems.values())
    pico = np.max(np.abs(mix))
    if pico < 1e-9:
        print("aviso: nenhum som foi adicionado; gravando silencio. Escreva a partitura em sound/gerar_sons.py.")
        _salvar(saida, np.zeros_like(mix))
        return
    mix = np.tanh(mix / pico * drive) / np.tanh(drive)
    mix = mix * 10 ** (pico_db / 20)
    tail = int(0.012 * SR)
    mix[-tail:] *= np.linspace(1, 0, tail)[:, None]
    _salvar(saida, mix)
    if pasta_stems:
        for nome, st in stems.items():
            _salvar(Path(pasta_stems) / f"{nome}.wav", st / pico)
    print({"pico_db": round(float(20 * np.log10(np.max(np.abs(mix)))), 2), "rms_db": round(float(20 * np.log10(np.sqrt(np.mean(mix ** 2)))), 2)})


# ---------- sons de objeto e de voz ----------
def latao(d, base, tau=0.16):
    """Metal: tampa, panela, trofeu. Parciais inarmonicas com ataque seco."""
    t = t_axis(d)
    x = sum(a * np.sin(2 * np.pi * base * r * t) * np.exp(-t / (tau / r ** 0.5)) for r, a in [(1, 1), (1.47, 0.8), (2.09, 0.7), (2.74, 0.5), (3.61, 0.35)])
    x = x + 0.5 * bp(noise(d), 1800, 6000) * np.exp(-t / 0.012)
    return fade(x / np.max(np.abs(x)), 0.0005, 0.02)


def miado(d, f0, f1, vib=7.0):
    """Voz de bicho: dente de serra com vibrato passando por dois formantes."""
    t = t_axis(d)
    f = f0 * (f1 / f0) ** (t / d) * (1 + 0.035 * np.sin(2 * np.pi * vib * t))
    fase = np.cumsum(f) / SR
    saw = 2 * (fase % 1) - 1
    x = bp(saw, 700, 1500) + bp(saw, 2200, 3600) * 0.45
    return fade(x / (np.max(np.abs(x)) + 1e-9), 0.03, 0.05)


def apito(d, f0, f1):
    """Apito de embolo: a queda de desenho animado."""
    t = t_axis(d)
    f = f0 * (f1 / f0) ** ((t / d) ** 1.25) * (1 + 0.012 * np.sin(2 * np.pi * 11 * t))
    fase = np.cumsum(f) / SR
    x = np.sin(2 * np.pi * fase) + 0.22 * np.sin(4 * np.pi * fase) + 0.04 * bp(noise(d), 800, 4000)
    return fade(x / np.max(np.abs(x)), 0.02, 0.03)


def zumbido(d, f=190):
    """Celular vibrando."""
    t = t_axis(d)
    x = bp(np.sign(np.sin(2 * np.pi * f * t)) * (0.6 + 0.4 * np.sin(2 * np.pi * 28 * t)), 150, 2600)
    return fade(x / np.max(np.abs(x)), 0.01, 0.02)


def alarme(d):
    """Despertador."""
    t = t_axis(d)
    g = (np.sin(2 * np.pi * 7.5 * t) > 0).astype(float)
    x = (np.sin(2 * np.pi * 1750 * t) + 0.5 * np.sin(2 * np.pi * 2630 * t)) * g
    return fade(x / 1.5, 0.005, 0.01)


def lapis(d):
    """Lapis riscando papel."""
    x = bp(noise(d) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t_axis(d)) ** 2), 2400, 7000)
    return fade(x / np.max(np.abs(x)), 0.01, 0.02)


def varrer(bus, x, at, gain, p0, p1):
    """Como Bus.add, com pan que anda de p0 a p1: para quem cruza a tela."""
    i = int(round(at * SR))
    n = min(len(x), len(bus.b) - i)
    th = (np.linspace(p0, p1, n) + 1) * np.pi / 4
    bus.b[i : i + n, 0] += x[:n] * gain * np.cos(th)
    bus.b[i : i + n, 1] += x[:n] * gain * np.sin(th)


# ---------- filme longo: um capitulo de cada vez ----------
ENVIOS = {"gota": 0.3, "golpe": 0.26, "ar": 0.1, "gesto": 0.08, "brilho": 0.45, "voz": 0.14, "metal": 0.26, "amb": 0.0}


class Capitulo:
    """Buses proprios, tempos absolutos do filme. c.add("golpe", impact(1.0), 68.71 + FRAME, 0.9, -0.2)"""

    def __init__(self, mix, ini, fim, seed):
        self.mix, self.ini = mix, ini
        iniciar(fim - ini + 1.2, seed)
        self.bus = {}

    def add(self, nome, x, T, g=1.0, pan=0.0):
        if nome not in self.bus:
            self.bus[nome] = Bus()
        self.bus[nome].add(x, T - self.ini, g, pan)

    def fecha(self):
        if not self.bus:
            return
        soma = sum(reverb(b.b, ENVIOS.get(nome, 0.1)) if ENVIOS.get(nome, 0.1) else b.b for nome, b in self.bus.items())
        i0 = int(round(self.ini * SR))
        n = min(len(soma), len(self.mix.b) - i0)
        self.mix.b[i0 : i0 + n] += soma[:n].astype(np.float32)


class Mixagem:
    """m = Mixagem(521.25); c = m.capitulo(0, 34.7); c.add(...); c.fecha(); m.salvar("assets/sfx_mix.wav")"""

    def __init__(self, total):
        self.total = total
        self.b = np.zeros((int(total * SR) + SR, 2), dtype=np.float32)
        self.n = 0

    def capitulo(self, ini, fim):
        self.n += 1
        return Capitulo(self, ini, fim, 20261105 + self.n)

    def salvar(self, saida, drive=1.2, pico_db=-3.0):
        """So limita: o nivel final dos efeitos sob a voz se ajusta em data-volume no <audio>."""
        pico = float(np.max(np.abs(self.b)))
        if pico < 1e-9:
            print("aviso: nenhum som foi adicionado; gravando silencio.")
            _salvar(saida, np.zeros_like(self.b[: int(self.total * SR)]))
            return
        mix = np.tanh(self.b / pico * drive) / np.tanh(drive) * 10 ** (pico_db / 20)
        mix = mix[: int(self.total * SR)]
        tail = int(0.02 * SR)
        mix[-tail:] *= np.linspace(1, 0, tail)[:, None]
        _salvar(saida, mix)
        print({"pico_antes": round(pico, 3), "rms_db": round(float(20 * np.log10(np.sqrt(np.mean(mix ** 2)) + 1e-12)), 2)})
