"""Tabela do filme. Tempos absolutos, presos às palavras da voz (roteiro/palavras.py)."""

TOTAL = 521.25
VOLUME_VOZ = 1
EXTRAS = """      <audio id="sfx" class="clip" src="assets/sfx_mix.wav" data-start="0" data-duration="521.25" data-track-index="6" data-volume="0.8"></audio>
      <audio id="bgm1" class="clip" src="assets/bgm/b_piano_186.mp3" data-start="0" data-duration="174" data-media-start="0" data-track-index="7" data-fade-in="1.5" data-fade-out="4" data-automation='{"version":1,"lanes":[{"target":"volume","points":[{"t":0,"v":0.16},{"t":78,"v":0.15},{"t":132,"v":0.14}]}]}'></audio>
      <audio id="bgm2" class="clip" src="assets/bgm/d_acustica_171.mp3" data-start="170" data-duration="161" data-media-start="0" data-track-index="8" data-fade-in="4" data-fade-out="3" data-automation='{"version":1,"lanes":[{"target":"volume","points":[{"t":0,"v":0.13},{"t":66,"v":0.12},{"t":120,"v":0.11}]}]}'></audio>
      <audio id="bgm3" class="clip" src="assets/bgm/a_acustica_270.mp3" data-start="328" data-duration="72" data-media-start="0" data-track-index="7" data-fade-in="3" data-fade-out="3" data-automation='{"version":1,"lanes":[{"target":"volume","points":[{"t":0,"v":0.5},{"t":72,"v":0.42}]}]}'></audio>
      <audio id="bgm4" class="clip" src="assets/bgm/b_piano_186.mp3" data-start="397" data-duration="61" data-media-start="60" data-track-index="8" data-fade-in="3" data-fade-out="4" data-automation='{"version":1,"lanes":[{"target":"volume","points":[{"t":0,"v":0.09},{"t":61,"v":0.08}]}]}'></audio>
      <audio id="bgm5" class="clip" src="assets/bgm/c_virada_138.mp3" data-start="455.79" data-duration="65.46" data-media-start="0" data-track-index="9" data-fade-in="3" data-fade-out="1.6" data-automation='{"version":1,"lanes":[{"target":"volume","points":[{"t":0,"v":0.9},{"t":38.6,"v":0.9},{"t":38.75,"v":0.6},{"t":41.2,"v":0.6},{"t":41.7,"v":0.2},{"t":65.46,"v":0.2}]}]}'></audio>"""

NOITE = "#090434"
CIANO = "#0a1f54"
CABECA = "#0e074d"
MAG = "#3a0458"
TEA = "#2a042f"
SAL = "#1a0547"
PEN = "#000220"
QUA = "#631c07"
SOM = "#00042a"
PRO = "#0f0337"
CEU = "#0b4a8a"


def C(id, ini, fim, *textos, **kw):
    d = dict(id=id, ini=ini, fim=fim, textos=list(textos))
    d.update(kw)
    return d


def T(t, em, y=240, x=960, size=120, halo=None, **kw):
    d = dict(t=t, em=em, y=y, x=x, size=size, halo=halo)
    d.update(kw)
    return d


CENAS = [
    # ABERTURA: noite violeta
    C("a1", 0, 6.08, T("ELA VAZA", 5.0, y=240, x=1540, size=124, halo=NOITE), fundo=NOITE),
    C("a2", 6.08, 15.52, fundo=NOITE),
    C("a3", 15.52, 20.32, T("POR ISSO FUNCIONA", 18.88, y=230, x=800, size=100, halo=NOITE), fundo=NOITE),
    C("a4", 20.32, 27.36, T("7 HÁBITOS", 22.88, ate=25.1, y=220, x=1150, size=128, halo=NOITE), T("7 SOLUÇÕES", 25.2, y=220, x=1150, size=128, halo=NOITE), fundo=NOITE),
    C("a5", 27.36, 34.64, T("APRENDIDO", 30.56, ate=32.3, y=150, size=124, halo=CEU), T("DESAPRENDIDO", 32.32, y=150, size=124, halo=CEU), fundo="#ffc83a"),
    # O QUE É CONFIANÇA: ciano, depois dentro da cabeça
    C("c1", 34.64, 44.32, T("NÃO É PERSONALIDADE", 37.52, y=180, size=104, halo="#0f3a68"), fundo=CIANO),
    C("c2", 44.32, 50.4, T("REPUTAÇÃO", 47.6, y=190, x=1240, size=128, halo="#0f3a68"), fundo=CIANO),
    C("c3", 50.4, 59.6, fundo=CABECA),
    C("c4", 59.6, 68.71, T("VEREDITO", 61.6, ate=63.1, y=200, x=1340, size=120, halo=CABECA), T("DÁ PRA CONFIAR?", 63.12, y=200, x=1370, size=92, halo=CABECA), fundo=CABECA),
    C("c5", 68.71, 74.63, T("NÃO", 68.73, ate=70.4, y=470, size=380, halo="#7a0f3e", hw=1500, hh=900), fundo=CABECA, flash=[68.71]),
    C("c6", 74.63, 78.35, T("ATÉ QUEM PARECE SEGURO", 75.19, y=170, size=88, halo="#0f3a68"), fundo=CIANO),
    # 1. DESCULPA DEMAIS: pétala magenta
    C("d1", 78.35, 89.19, T("1", 78.5, ate=81.5, x=330, y=330, size=300, halo=MAG, hw=700, hh=700), T("DESCULPA DEMAIS", 80.23, ate=81.5, x=960, y=170, size=104, halo=MAG), fundo=MAG),
    C("d2", 89.19, 97.83, T("UM ÚNICO DIA", 90.79, ate=93.7, x=620, y=180, size=104, halo=MAG), fundo=MAG),
    C("d3", 97.83, 109.35, T("EU SOU UM INCÔMODO", 107.83, x=960, y=180, size=108, halo=MAG), fundo=MAG),
    C("d4", 109.35, 121.99, T("GRATIDÃO", 112.47, ate=113.3, y=170, size=128, halo=MAG), T("DESCULPA O ATRASO", 113.35, ate=115.5, y=170, size=96, halo=MAG), T("OBRIGADO POR ESPERAR", 115.59, ate=117.2, y=170, size=96, halo=MAG, cor=["#ffe14a", None, None]), T("DESCULPA A MENSAGEM LONGA", 117.27, ate=119.65, y=170, size=84, halo=MAG), T("OBRIGADO POR LER TUDO", 119.75, y=170, size=92, halo=MAG, cor=["#ffe14a", None, None, None]), fundo=MAG),
    C("d5", 121.99, 132.18, T("OUTRA POSTURA", 123.99, ate=127, y=170, size=120, halo=MAG), fundo=MAG),
    # 2. COMPARAR: teatro, aldeia, feed
    C("e1", 132.18, 137.3, T("2", 132.74, ate=135.2, x=240, y=330, size=300, halo=TEA, hw=700, hh=700), T("SEUS BASTIDORES", 134.34, y=170, x=1040, size=104, halo=TEA), fundo=TEA),
    C("e2", 137.3, 149.14, T("1954", 137.54, ate=140.2, y=170, x=1480, size=200, halo=TEA, hh=480), T("LEON FESTINGER", 140.26, ate=143.7, y=150, x=1470, size=84, halo=TEA), T("COMPARAÇÃO SOCIAL", 143.86, ate=147, y=130, x=960, size=92, halo=TEA), fundo=TEA),
    C("e3", 149.14, 155.62, T("ALGUMAS DEZENAS", 152.42, y=190, size=112, halo="#5a2a1e"), fundo="#edc32e"),
    C("e4", 155.62, 162.74, T("MILHARES", 156.58, ate=159.2, y=190, size=136, halo=TEA), T("EDITADOS", 159.3, y=190, size=136, halo=TEA), fundo=TEA),
    C("e5", 162.74, 169.86, T("TERÇA-FEIRA COMUM", 165.54, ate=168.7, y=130, x=1350, size=80, halo=TEA), T("ATRASADO", 168.98, y=130, x=1350, size=112, halo=TEA), fundo=TEA),
    C("e6", 169.86, 180.18, T("DIMINUA A CORRIDA", 170.82, ate=174, y=170, size=108, halo=TEA), T("VOCÊ, MÊS PASSADO", 174.34, y=170, size=108, halo=TEA, cor=[None, "#ffe14a", "#ffe14a"]), fundo=TEA),
    C("e7", 180.18, 186.09, T("MESMO LUGAR", 184.26, y=180, size=128, halo=TEA), fundo=TEA),
    # 3. SIM QUERENDO DIZER NÃO: sala em pântano ácido
    C("f1", 186.09, 194.89, T("3", 186.57, ate=189.4, x=250, y=320, size=300, halo=SAL, hw=700, hh=700), T("SIM QUERENDO NÃO", 187.69, ate=189.4, x=1020, y=170, size=100, halo=SAL), fundo=SAL),
    C("f2", 194.89, 200.73, T("POR FAVOR, NÃO", 196.81, ate=197.9, y=180, x=1320, size=96, halo=SAL), T("UM POUCO MENOR", 199.69, y=180, size=108, halo=SAL), fundo=SAL),
    C("f3", 200.73, 212.81, T("SEGUNDO LUGAR", 207.53, y=130, x=470, size=88, halo=SAL), fundo=SAL),
    C("f4", 212.81, 227.45, T("COMPRAR TEMPO", 215.45, ate=218.9, y=170, size=120, halo=SAL), T("ESPAÇO PARA DECIDIR", 222.41, ate=226.8, y=170, size=104, halo=SAL), fundo=SAL),
    C("f5", 227.45, 236.09, T("NÃO DEVE DEFESA", 233.05, y=170, x=1120, size=108, halo=SAL), fundo=SAL),
    # 4. A VOZ: penumbra
    C("g1", 236.09, 246.1, T("4", 236.81, ate=239.8, x=250, y=320, size=300, halo=PEN, hw=700, hh=700), T("A VOZ NA CABEÇA", 237.85, ate=239.8, x=1020, y=170, size=104, halo=PEN), fundo=PEN),
    C("g2", 246.1, 254.9, T("NUNCA A QUEM AMA", 246.42, ate=248.8, y=160, size=100, halo=PEN), T("TODOS OS DIAS", 251.7, ate=253.7, y=160, size=112, halo=PEN), T("“REALISTA”", 253.94, y=160, size=120, halo=PEN), fundo=PEN),
    C("g3", 254.9, 268.02, T("AFIADA?", 258.1, ate=259.1, y=170, x=1000, size=112, halo=PEN), T("KRISTIN NEFF", 260.34, ate=262, y=170, x=1240, size=92, halo=PEN), T("AUTOCOMPAIXÃO", 262.1, ate=265.3, y=170, x=1240, size=100, halo=PEN), T("MAIS RESILIÊNCIA", 265.46, y=170, x=1200, size=100, halo=PEN, cor=[None, "#ffe14a"]), fundo=PEN),
    C("g4", 268.02, 273.38, T("TENTA DE NOVO", 272.18, y=170, size=120, halo=PEN), fundo=PEN),
    C("g5", 273.38, 284.82, T("DIRIA A UM AMIGO?", 277.54, ate=279.7, y=170, size=108, halo=PEN), T("REESCREVA", 279.78, y=170, size=128, halo=PEN, cor=["#ffe14a"]), fundo=PEN),
    C("g6", 284.82, 289.66, fundo=PEN),
    # 5. PROMESSAS: quarto em sol e ferrugem
    C("h1", 289.66, 300.34, T("5", 290.42, ate=294.2, x=250, y=320, size=300, halo=QUA, hw=700, hh=700), T("PEQUENAS PROMESSAS", 291.78, ate=294.2, x=1040, y=170, size=96, halo=QUA), fundo=QUA),
    C("h2", 300.34, 310.41, T("INOFENSIVA", 301.38, ate=304.8, y=170, x=620, size=112, halo=QUA), T("NÃO VALE NADA", 308.73, y=170, x=620, size=112, halo=QUA), fundo=QUA),
    C("h3", 310.41, 319.53, T("ALBERT BANDURA", 311.21, ate=314.4, y=120, x=1180, size=92, halo=QUA), T("AUTOEFICÁCIA", 314.57, y=120, x=1180, size=112, halo=QUA), fundo=QUA),
    C("h4", 319.53, 328.73, T("FAZER AS COISAS", 322.81, ate=325.8, y=170, size=112, halo=QUA), T("PROVAS DA SUA VIDA", 325.93, y=170, size=104, halo=QUA), fundo=QUA),
    C("h5", 328.73, 341.37, T("TÃO PEQUENAS", 331.05, ate=333.3, y=170, size=120, halo=QUA), T("DEPOIS CUMPRA", 339.61, y=170, size=120, halo=QUA, cor=[None, "#ffe14a"]), fundo=QUA),
    C("h6", 341.37, 349.32, T("DE NOVO E DE NOVO", 341.45, ate=345.3, y=170, x=1120, size=92, halo=QUA), T("CREDIBILIDADE", 347.37, y=170, x=1120, size=112, halo=QUA), fundo=QUA),
    # 6. EVITAR: selva sombria
    C("i1", 349.32, 359.48, T("6", 349.8, ate=352.9, x=250, y=320, size=300, halo=SOM, hw=700, hh=700), T("EVITAR O DESCONFORTO", 350.6, ate=352.9, x=1040, y=170, size=88, halo=SOM), fundo=SOM),
    C("i2", 359.48, 369.56, T("ALÍVIO", 362.12, ate=364.8, y=170, x=1160, size=128, halo=SOM), T("RECOMPENSA", 365.88, y=170, x=1160, size=120, halo=SOM, cor=["#ffe14a"]), fundo=SOM),
    C("i3", 369.56, 382.36, T("ERA PERIGOSO?", 373.24, ate=375.6, y=170, x=620, size=96, halo=SOM), T("O MEDO VIVO", 380.84, y=170, x=460, size=92, halo=SOM), fundo=SOM),
    C("i4", 382.36, 392.92, T("UMA COISA POR DIA", 383.96, ate=388.3, y=170, x=560, size=76, halo=SOM), fundo=SOM),
    C("i5", 392.92, 399.9, T("NÃO PRECISA SER CORAJOSO", 393.24, ate=395.3, y=170, size=84, halo=SOM), T("PROVAS", 396.36, ate=398.6, y=170, x=1180, size=128, halo=SOM, cor=["#ffe14a"]), fundo=SOM),
    # 7. APROVAÇÃO: violeta profundo
    C("j1", 399.9, 407.8, T("7", 400.28, ate=403.6, x=250, y=320, size=300, halo=PRO, hw=700, hh=700), T("PRECISAR DA APROVAÇÃO", 403.72, y=170, size=96, halo=PRO, cor=[None, None, "#7df0ff"]), fundo=PRO),
    C("j2", 407.8, 416.97, fundo=PRO),
    C("j3", 416.97, 427.61, T("JENNIFER CROCKER", 417.85, ate=421.5, y=150, x=1200, size=84, halo=PRO), T("VALIDAÇÃO EXTERNA", 422.25, ate=426.2, y=150, x=1200, size=84, halo=PRO), T("FRÁGIL", 426.33, y=150, x=1200, size=128, halo=PRO), fundo=PRO),
    C("j4", 427.61, 433.29, T("EMPRESTADO", 428.89, ate=430.8, y=150, x=560, size=104, halo=PRO), T("COBRAM DE VOLTA", 430.97, y=150, x=560, size=92, halo=PRO), fundo=PRO),
    C("j5", 433.29, 448.4, T("DECIDA PRIMEIRO", 434.49, ate=438.3, y=150, x=1140, size=100, halo=PRO, cor=[None, "#ffe14a"]), T("CONTRIBUIÇÃO", 445.13, ate=446.3, y=150, x=1140, size=112, halo=PRO), T("NÃO VEREDITO", 446.25, y=150, x=1140, size=112, halo=PRO), fundo=PRO),
    # REVISÃO E VIRADA
    C("k1", 448.4, 460.3, T("OLHE OS SETE", 449.13, ate=450.8, y=230, size=112, halo=NOITE), fundo=NOITE),
    C("k2", 460.3, 467.61, T("SÃO HÁBITOS", 466.49, y=170, size=136, halo=NOITE, cor=[None, "#ffe14a"]), fundo=NOITE),
    C("k3", 467.61, 477.62, T("DEVAGAR, EM SILÊNCIO", 469.85, ate=473.9, y=150, size=100, halo=NOITE), T("NÃO SE ENCONTRA", 475.21, y=150, size=112, halo=NOITE), fundo=NOITE),
    C("k4", 477.62, 488.42, T("SE CONQUISTA", 478.58, ate=482, y=150, size=124, halo=CEU), fundo="#ffc83a"),
    C("k5", 488.42, 497.14, T("GOTA A GOTA", 494.5, y=720, x=1300, size=88, halo="#01403a", hw=1000, hh=300), fundo="#ffc83a"),
    # FECHAMENTO
    C("l1", 497.14, 506.74, T("NÃO OS SETE", 498.26, ate=502.7, y=150, size=120, halo=CEU), T("ESCOLHA UM", 502.82, ate=504.8, y=124, size=124, halo=CEU), T("COMECE HOJE", 504.9, y=150, size=136, halo=CEU, cor=[None, "#fff6b0"]), fundo="#ffc83a"),
    C("l2", 506.74, 514.42, T("QUAL BATEU MAIS PERTO?", 508.5, ate=511.2, y=120, size=96, halo=CEU), T("CONTE NOS COMENTÁRIOS", 511.3, y=120, size=92, halo=CEU), fundo="#ffc83a"),
    C("l3", 514.42, 521.25, T("SE INSCREVA", 516.18, ate=517.45, y=130, size=124, halo=CEU), T("SEU EU DO FUTURO AGRADECE", 517.54, y=104, size=84, halo=CEU, cor=[None, None, None, None, "#fff6b0"]), fundo="#ffc83a"),
]
