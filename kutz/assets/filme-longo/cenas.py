"""Tabela do filme: uma linha por cena, com tempos absolutos presos às palavras da voz (roteiro/palavras.py).
O que acontece em cada cena fica em roteiro/fontes/<id>.js. Depois de mudar, rode python roteiro/construir.py."""

TOTAL = None  # None: termina no fim da última cena
VOLUME_VOZ = 1
VOLUME_EFEITOS = 0.8
EXTRAS = ""  # música: <audio> com id, data-start, data-duration, data-media-start e data-automation (references/som.md)

NOITE = "#090434"


def C(id, ini, fim, *textos, **kw):
    d = dict(id=id, ini=ini, fim=fim, textos=list(textos))
    d.update(kw)
    return d


def T(t, em, y=240, x=960, size=120, halo=None, **kw):
    """Texto: entra em `em`, sai em `ate` (ou no fim da cena). cor: lista por palavra, None mantém branco."""
    d = dict(t=t, em=em, y=y, x=x, size=size, halo=halo)
    d.update(kw)
    return d


CENAS = [
    C("a1", 0, __FIM__, T("TROQUE ESTE TEXTO", __EM__, y=200, size=96, halo=NOITE), fundo=NOITE),
]
