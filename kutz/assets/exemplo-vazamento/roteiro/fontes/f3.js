/* o custo: cada sim é uma caixa no pódio dos outros; ele fica no segundo degrau, olhando para cima */
const W = c.mundo("sala", { janela: 1400 });
c.camera({ cy: 700, z: [[200.73, 1.0], [212.81, 1.07, "power1.inOut"]], x: [[200.73, 40], [212.81, -40, "power1.inOut"]] });
const CH = W.chao;
/* pódio */
const pd = el("g", {}, c.ator);
[[1020, 330, "1", "#392999"], [520, 170, "2", "#7a2d13"]].forEach((q) => {
  el("rect", { x: q[0] - 230, y: CH - q[1], width: 460, height: q[1] + 30, rx: 20, fill: "#f7ed31", transform: "translate(4,-5)" }, pd);
  el("rect", { x: q[0] - 230, y: CH - q[1], width: 460, height: q[1] + 30, rx: 20, fill: q[3] }, pd);
  const t = P.palavra(pd, q[2], { size: 110, sombra: "#1a0547" });
  t.setAttribute("transform", `translate(${q[0]} ${CH - q[1] / 2 + 8})`);
});
/* caixas caindo no degrau 1 */
const pos = [[900, 0], [1090, 0], [995, 1], [1185, 1], [905, 2], [1090, 2], [1000, 3], [1190, 3]];
const tempos = [202.89, 203.77, 204.41, 205.13, 208.57, 209.13, 209.93, 210.81];
pos.forEach((q, i) => {
  const b = P.caixa(c.ator, "SIM", { w: 180, h: 120, size: 50 });
  c.cai(b, q[0], CH - 330 - 62 - q[1] * 122, { em: tempos[i], d: 0.28, alto: 900, s: 1 });
});
/* o cérebro anota */
const b = c.cerebro();
const hB = humor([[204.41, "decidido"]]);
const entra = lane([[204.2, 2400], [204.9, 1660, "back.out(1.4)"]]);
const g = c.heroi();
const h = humor([[200.73, "chateado"], [202.89, "forcado"], [205.8, "triste"], [208.57, "chateado"], [211.85, "cansado"]]);
const m = gestos([[200.73, "peito"]]);
const S = 0.92;
const X = 520;
const topo = CH - 170;
return (T) => {
  const pulo = tempos.reduce((v, em) => (T > em + 0.28 && T < em + 0.5 ? 1 : v), 0);
  g.pose({ T, x: X, y: topo - 256 * S - pulo * 5, s: S, chao: topo, ...h(T), mao: m(T), look: [0.9, -0.8], semGotas: true });
  b.pose({ T, x: entra(T), y: CH - 230, s: 0.92, chao: CH, ...hB(T), look: [-0.9, -0.2], maoE: [-180, -30 + 8 * Math.sin(T * 12)] });
};
