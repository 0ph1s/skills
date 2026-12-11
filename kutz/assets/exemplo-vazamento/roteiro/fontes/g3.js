/* a lâmina afiada no esmeril, que quebra em "mas". Depois o livro, e a mola da resiliência */
const W = c.mundo("penumbra", { seed: 4 });
c.camera({ cy: 700, z: [[254.9, 1.1], [259.14, 1.0, "power2.inOut"], [268.02, 1.05, "power1.inOut"]] });
const CH = W.chao;
/* esmeril */
const es = el("g", {}, c.ator);
const roda = el("g", {}, es);
el("circle", { r: 170, fill: "#362093" }, roda);
el("circle", { r: 132, fill: "#1f1468" }, roda);
for (let i = 0; i < 10; i++) pill(roda, Math.cos(i * 0.63) * 100, Math.sin(i * 0.63) * 100, 40, 12, (i * 0.63 * 180) / Math.PI, "#4fa8ff", 0.8);
el("circle", { r: 26, fill: "#4fa8ff" }, roda);
el("path", { d: "M -60 150 L -110 330 L 110 330 L 60 150 Z", fill: "#170936" }, es);
c.trilha(es, { x: 1180, y: CH - 340, o: (T) => (T < 259.6 ? 1 : 0) });
const lam = el("g", {}, c.ator);
el("path", { d: "M -210 -22 L 150 -22 L 210 0 L 150 22 L -210 22 Z", fill: "#e0fbff" }, lam);
el("path", { d: "M -210 -22 L 150 -22 L 210 0 L -210 0 Z", fill: "#ffffff" }, lam);
el("rect", { x: -300, y: -24, width: 100, height: 48, rx: 12, fill: "#7a2d13" }, lam);
const pedaco = el("g", {}, lam);
const fa = el("g", {}, c.ator);
const R = rng(3);
const sparks = [];
for (let i = 0; i < 16; i++) sparks.push({ n: el("rect", { width: 24, height: 7, rx: 3.5, x: -12, y: -3.5, fill: i % 2 ? "#ffe14a" : "#fff" }, fa), a: -2.9 + R() * 1.6, v: 300 + R() * 500, d: R() });
/* livro */
const lv = P.livro(c.ator, { capa: "#ff5ab0" });
c.trilha(lv, { x: 1200, y: lane([[259.3, -300], [259.9, 520, "back.out(1.4)"]]), r: lane([[259.3, 30], [259.9, -4, "back.out(1.4)"]]), s: lane([[265.1, 1.6], [265.4, 0, "power2.in"]]), o: (T) => (T > 259.3 && T < 265.4 ? 1 : 0) });
/* a mola: resiliência */
const mola = el("g", { fill: "none", stroke: "#ffe14a", "stroke-width": 16, "stroke-linecap": "round" }, c.ator);
const curva = el("path", {}, mola);
const g = c.heroi();
const h = humor([[254.9, "decidido"], [259.14, "surpreso"], [260, "normal"], [262.1, "sorriso"], [265.46, "feliz"], [267.14, "sorriso"]]);
const m = gestos([[254.9, "pega"], [259.3, "defesa"], [260, "repouso"], [265.5, "cima"], [267, "quadril"]]);
const pula = lane([[265.46, 0], [265.8, 120, "power2.out"], [266.15, 0, "power2.in"], [266.5, 90, "power2.out"], [266.85, 0, "power2.in"]]);
return (T) => {
  roda.setAttribute("transform", `rotate(${(T * 700) % 360})`);
  const af = T < 259.14;
  const S = 1.08;
  const X = 500;
  const y0 = CH - 256 * S;
  const pl = pula(T);
  const mola0 = T > 265.46;
  mola.setAttribute("display", mola0 ? "inline" : "none");
  if (mola0) {
    let d = `M ${X - 70} ${CH + 6}`;
    const alt = 18 + pl * 0.92;
    for (let i = 1; i <= 8; i++) d += ` L ${X + (i % 2 ? 70 : -70)} ${(CH + 6 - (alt * i) / 8).toFixed(1)}`;
    curva.setAttribute("d", d);
  }
  g.pose({ T, x: X, y: y0 - pl, s: S, chao: CH - pl * 0.9, ...h(T), mao: m(T), look: af ? [0.95, 0.1] : T < 265 ? [0.9, -0.2] : [0.3, -0.7], semGotas: true, sombra: T < 265.4 });
  const mao = g.maoD;
  if (T < 259.6) {
    lam.setAttribute("display", "inline");
    const vib = af ? 3 * Math.sin(T * 80) : 0;
    const quebra = T > 259.14 ? (T - 259.14) * 280 : 0;
    lam.setAttribute("transform", `translate(${(mao[0] + 180).toFixed(1)} ${(mao[1] + vib + quebra).toFixed(1)}) rotate(${(-6 + quebra * 0.5).toFixed(1)})`);
  } else lam.setAttribute("display", "none");
  sparks.forEach((Q) => {
    const a = ((T + Q.d) % 0.5) / 0.5;
    const on = T < 259.14;
    Q.n.setAttribute("opacity", on ? 1 - a : 0);
    Q.n.setAttribute("transform", `translate(${(1010 + Math.cos(Q.a) * Q.v * a * 0.5).toFixed(1)} ${(CH - 340 + Math.sin(Q.a) * Q.v * a * 0.5 + 500 * a * a * 0.25).toFixed(1)}) rotate(${((Q.a * 180) / Math.PI).toFixed(1)})`);
  });
};
