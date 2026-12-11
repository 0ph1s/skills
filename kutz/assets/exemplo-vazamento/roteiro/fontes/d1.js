/* 1: cada "desculpa" é um bloco que cai na cabeça dele, e ele encolhe */
const W = c.mundo("escritorio", { janela: 1120 });
c.camera({ cy: 760, z: [[78.35, 1.0], [89.19, 1.06, "power1.inOut"]] });
const CH = W.chao;
const ab = abre(c, 900, 640, 78.35, 0.7);
const X = 880;
const hs = [81.67, 84.31, 87.19];
const Sz = lane([[78.35, 1.24], [hs[0] + 0.2, 1.24], [hs[0] + 0.4, 1.12, "back.out(2)"], [hs[1] + 0.2, 1.12], [hs[1] + 0.4, 1.0, "back.out(2)"], [hs[2] + 0.2, 1.0], [hs[2] + 0.4, 0.88, "back.out(2)"]]);
const amassa = (T) => hs.reduce((v, em) => {
  const a = T - em - 0.2;
  return a < 0 || a > 0.3 ? v : v * (1 - 0.24 * Math.sin((a / 0.3) * Math.PI));
}, 1);
/* colega atrás da mesa */
const col = c.outro({ forma: "alto", liq: "verde", nivel: 0.8, simples: false });
const mesa = P.mesa(c.ator, { w: 520 });
mesa.setAttribute("transform", `translate(1480 ${CH - 130})`);
const g = c.heroi();
const h = humor([[78.35, "normal"], [80.23, "forcado"], [81.7, "timido"], [84.3, "forcado"], [85.3, "timido"], [87.2, "triste"]]);
const m = gestos([[78.35, "repouso"], [80.3, "peito"], [82.7, "acena"], [84.3, "peito"], [85.3, "cabeca"], [88.0, "peito"]]);
const blocos = hs.map((em, i) => ({ g: P.tijolo(c.ator, "DESCULPA", { w: 380, size: 54, cor: "#ff5ab0", esc: "#c2185b", rim: "#ffd3f1", tinta: "#ffffff" }), em, i }));
const bal = [[82.71, 84.1, "UMA PERGUNTA"], [85.27, 87.0, "DEVO ESTAR ERRADO"]];
bal.forEach((q) => c.pop(P.balao(c.ator, q[2], { size: 40, cor: "#fff4c2" }), 1240, 420, { em: q[0], ate: q[1], s: 1, bob: 3 }));
return (T) => {
  ab(T);
  const S = Sz(T);
  const am = amassa(T);
  const y = CH - 256 * S * am;
  g.pose({ T, x: X, y, s: S, sy: am, sx: 2 - am, chao: CH, ...h(T), mao: m(T), look: [0.85, -0.05], semGotas: true });
  const topo = y - 246 * S * am;
  blocos.forEach((B) => {
    if (T < B.em) { B.g.setAttribute("display", "none"); return; }
    B.g.setAttribute("display", "inline");
    const alvo = topo - 44 - B.i * 72;
    const dt = T - B.em;
    const yy = dt < 0.2 ? -120 + (alvo + 120) * (dt / 0.2) * (dt / 0.2) : alvo;
    B.g.setAttribute("transform", `translate(${X + (B.i - 1) * 8} ${yy.toFixed(1)}) rotate(${(B.i - 1) * 3})`);
  });
  col.pose({ T, x: 1500, y: CH - 256 * 1.08 - 30, s: 1.08, chao: CH, boca: 0.1, lid: 0.4, brow: -4, look: [-0.8, 0], mao: { e: [-130, 40], d: [-40, 44] } });
};
