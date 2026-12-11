/* Cena de exemplo: mundo, câmera, personagem com humor e gesto, objeto que entra e gota. T é o tempo absoluto do filme. */
const W = c.mundo("noite", { lua: 1780 });
const CH = W.chao;
c.camera({ cy: 760, z: [[c.ini, 1.0], [c.fim, 1.05, "power1.inOut"]] });

/* personagem de exemplo: troque em assets/personagens.js */
const corpoG = el("g", {}, c.ator);
const cor = lin(c.fg, c.id + "-cg", 0, -170, 0, 110, [[0, "#ffd21f"], [0.42, "#ff7a12"], [1, "#c2150f"]]);
const corpo = part(corpoG, c.fg, c.id + "-cp", "M -120 10 C -130 -110, -60 -170, 10 -168 C 90 -170, 140 -100, 128 10 C 120 90, 60 110, 0 110 C -70 110, -114 80, -120 10 Z", { fill: cor, rim: "#fff3ad" });
el("path", { d: "M -140 30 C -60 110, 70 110, 150 20 L 150 140 L -140 140 Z", fill: "#8e0d22", opacity: 0.8 }, corpo.detalhe);
const oA = eye(corpoG, c.fg, c.id + "-oa", -32, -62, 34, { ring: "#ffd83b", socket: "#1a0547", lid: "#ff7a12", brow: "#3a0528", bloom: "#ff7a12", bloomOp: 0.2 });
const oB = eye(corpoG, c.fg, c.id + "-ob", 54, -66, 26, { ring: "#ffd83b", socket: "#1a0547", lid: "#ff7a12", brow: "#3a0528", bloom: "#ff7a12", bloomOp: 0.2 });
const pE = limb(c.ator, { color: "#a81b28", hi: "#ff8a2a", w1: 26, w2: 18 });
const pD = limb(c.ator, { color: "#b3161f", hi: "#ff8a2a", w1: 28, w2: 20 });
const h = humor([[c.ini, "normal"], [c.ini + 1.5, "surpreso"], [c.ini + 2.5, "sorriso"]]);

const b = P.balao(c.ator, "OI", { size: 64, cor: "#fff4c2" });
c.pop(b, 1240, 420, { em: c.ini + 1.5, s: 1, bob: 4 });
c.gota(1240, -40, CH + 30, c.ini + 2.2, { s: 1.6 });
const luz = raios(c, 960, -140, c.ini + 2.5, { forca: 0.5, cor: "#7a5cff", centro: "#d0a0ff" });

return (T) => {
  luz(T);
  const H = h(T);
  const X = 960;
  const y = CH - 200;
  corpoG.setAttribute("transform", `translate(${X} ${y})`);
  oA.set(0.6, -0.1, H.lid, H.brow);
  oB.set(0.6, -0.1, H.lid, -H.brow);
  pE.set([X - 70, y + 90], [X - 90, CH], 80, 80, 1);
  pD.set([X + 70, y + 90], [X + 90, CH], 80, 80, -1);
};
