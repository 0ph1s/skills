/* fugir dá alívio. O alívio é doce, e o cérebro come e pede mais: é assim que aprende */
const W = c.mundo("sombria", { seed: 3 });
c.camera({ cy: 760, z: [[359.48, 1.0], [369.56, 1.07, "power1.inOut"]] });
const CH = W.chao;
const S = 1.08;
const X = 500;
const g = c.heroi();
const h = humor([[359.48, "medo"], [361, "normal"], [362.12, "alivio"], [363.88, "surpreso"], [364.8, "normal"], [365.9, "sorriso"]]);
const m = gestos([[359.48, "peito"], [362.1, "repouso"], [362.8, "peito"], [365.9, "pega"]]);
/* a fera vai ficando para trás, e ao fundo olhos nos arbustos */
const olhos = el("g", {}, c.W.mid);
[[1540, 620], [1680, 560], [1420, 660]].forEach((q) => {
  el("circle", { cx: q[0] - 18, cy: q[1], r: 11, fill: "#7df0d0" }, olhos);
  el("circle", { cx: q[0] + 18, cy: q[1], r: 11, fill: "#7df0d0" }, olhos);
});
/* armadilha: uma gaiola desce lentamente e ele não vê */
const gai = el("g", { fill: "none", stroke: "#4fd8c8", "stroke-width": 9, "stroke-linecap": "round" }, c.ator);
for (let i = 0; i < 7; i++) el("path", { d: `M ${-240 + i * 80} -260 L ${-240 + i * 80} 300` }, gai);
el("path", { d: "M -260 -260 L 260 -260 M -260 -60 L 260 -60", "stroke-width": 16 }, gai);
el("path", { d: "M 0 -260 L 0 -900", "stroke-width": 6 }, gai);
c.trilha(gai, { x: X, y: lane([[363.4, -520], [364.6, -130, "power2.inOut"], [368.95, -90, "none"], [369.35, CH - 300, "power3.in"]]), o: (T) => (T > 363.3 ? 1 : 0) });
/* cérebro e o doce */
const b = c.cerebro();
const hB = humor([[365.0, "normal"], [366.5, "sorriso"], [368, "feliz"]]);
const entra = lane([[364.9, 2400], [365.6, 1320, "back.out(1.4)"]]);
const doces = [366.0, 366.6, 367.2, 367.8, 368.4, 369.0];
doces.forEach((em) => {
  const d = el("g", {}, c.ator);
  el("path", { d: "M -46 -16 L -22 0 L -46 16 Z", fill: "#ff9ad6" }, d);
  el("path", { d: "M 46 -16 L 22 0 L 46 16 Z", fill: "#ff9ad6" }, d);
  el("circle", { r: 26, fill: "#ff3f9a" }, d);
  el("circle", { cx: -8, cy: -8, r: 7, fill: "#ffe3f4" }, d);
  c.voa(d, [X + 150, 560], [1320, 560], { em, ate: em + 0.46, ease: "power1.in", arco: 150, some: em + 0.46, r: [0, 500] });
});
return (T) => {
  g.pose({ T, x: X, y: CH - 256 * S, s: S, chao: CH, ...h(T), mao: m(T), look: T < 363.8 ? [-0.8, 0] : T < 365 ? [0.3, -0.9] : [0.9, 0], semGotas: true });
  b.pose({ T, x: entra(T), y: CH - 260, s: 1.2, chao: CH, ...hB(T), look: [-0.9, 0.1], boca: 0.9 });
};
