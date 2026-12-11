/* sozinho, à noite, um tijolo de cada vez. Depois o mapa do tesouro que não leva a lugar nenhum */
const W = c.mundo("noite", { lua: 1800, alto: false });
c.camera({ cy: 760, z: [[467.61, 1.0], [477.62, 1.08, "power1.inOut"]] });
const CH = W.chao;
const muro = [[1000, 0], [1190, 0], [1380, 0], [1095, 1], [1285, 1], [1190, 2]];
const tempos = [468.33, 468.89, 469.85, 470.81, 471.93, 473.13];
muro.forEach((q, i) => {
  const b = P.tijolo(c.ator, "", { w: 186 });
  c.cai(b, q[0], CH - 26 - q[1] * 78, { em: tempos[i], d: 0.3, alto: 300, ate: 474.3 });
});
/* mapa */
const mp = el("g", {}, c.ator);
P.papel(mp, { w: 520, h: 360 });
const tr = el("path", { d: "M -190 110 C -120 40, -60 120, 0 40 C 50 -20, 100 40, 170 -80", fill: "none", stroke: "#c2150f", "stroke-width": 8, "stroke-dasharray": "22 16", "stroke-linecap": "round" }, mp);
const xm = P.xis(mp);
xm.setAttribute("transform", "translate(180 -90) scale(0.6)");
c.trilha(mp, { x: 1170, y: lane([[474.41, 1400], [474.9, 560, "back.out(1.4)"]]), r: -3, s: lane([[476.81, 1], [477.3, 0, "power2.in"]]), o: (T) => (T > 474.4 && T < 477.3 ? 1 : 0) });
c.pop(P.xis(c.ator), 1170, 560, { em: 476.81, ate: 477.3, s: 3.4 });
const g = c.heroi();
const h = humor([[467.61, "decidido"], [471.6, "sorriso"], [474.41, "normal"], [475.5, "chateado"], [476.9, "sorriso"]]);
const m = gestos([[467.61, "pega"], [474.2, "quadril"]]);
return (T) => {
  const S = 1.04;
  g.pose({ T, x: 560, y: CH - 256 * S - (T < 474 ? Math.abs(Math.sin(T * 3.5)) * 6 : 0), s: S, chao: CH, ...h(T), mao: m(T), look: [0.9, 0.1], semGotas: true });
};
