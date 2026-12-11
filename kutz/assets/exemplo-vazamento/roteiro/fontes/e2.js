/* 1954: o professor no palco, com lousa; depois a régua entre dois frascos */
const W = c.mundo("teatro", { semPlateia: true });
c.camera({ cy: 700, x: [[137.3, 0], [145.1, 0], [145.8, -30, "power2.inOut"]], z: [[137.3, 1.0], [149.14, 1.05, "power1.inOut"]] });
const CH = W.chao;
c.fore.setAttribute("opacity", 1);
Mundos.moldura(c, "#14021e", "#1c0326", "#470724", { alto: false });
/* lousa */
const L = el("g", { transform: `translate(640 ${CH - 400})` }, c.W.mid);
el("rect", { x: -320, y: -210, width: 640, height: 420, rx: 16, fill: "#a64d38" }, L);
el("rect", { x: -296, y: -188, width: 592, height: 376, rx: 8, fill: "#0f3a2e" }, L);
ticks(L, 26, [-280, -170, 280, 170], { color: "#1f5c4a", len: 26, width: 6, opacity: 0.8, angle: 8 }, 5);
const giz = el("g", { fill: "none", stroke: "#fff7e0", "stroke-width": 9, "stroke-linecap": "round" }, L);
el("circle", { cx: -120, cy: -20, r: 62 }, giz);
el("circle", { cx: 120, cy: -20, r: 62 }, giz);
el("path", { d: "M -28 -20 L 28 -20 M 12 -36 L 28 -20 L 12 -4" }, giz);
const prof = c.outro({ forma: "alto", liq: "cinza", nivel: 0.7, simples: false });
const oc = el("g", { fill: "none", stroke: "#0d0a52", "stroke-width": 7 }, prof.slot);
el("circle", { cx: -34, cy: -78, r: 37 }, oc);
el("circle", { cx: 40, cy: -82, r: 32 }, oc);
const hP = humor([[137.3, "falando"], [139.2, "normal"], [140.6, "falando"], [141.5, "normal"]]);
/* a régua e a comparação em 145 s */
const reg = P.regua(c.ator, 620);
c.trilha(reg, { x: 1340, y: lane([[145.38, CH + 1000], [145.8, CH + 10, "back.out(1.4)"]]), s: 1 });
const hE = c.heroi();
const alto = c.outro({ forma: "alto", liq: "rosa", nivel: 0.9, simples: false });
const hH = humor([[145.38, "normal"], [147.06, "chateado"]]);
const hA = humor([[145.38, "orgulho"]]);
const ent = lane([[145.38, 0], [145.9, 1, "back.out(1.3)"]]);
return (T) => {
  const u = ent(T);
  prof.pose({ T, x: 1120 + u * 1200, y: CH - 256 * 1.0, s: 1.0, chao: CH, ...hP(T), mao: T < 141 ? GESTO.repouso : GESTO.aponta, flip: -1, look: [0.8, -0.2] });
  hE.pose({ T, x: 1110 + (1 - u) * 1200, y: CH - 256 * 0.9, s: 0.9, chao: CH, ...hH(T), look: [0.7, -0.7], mao: GESTO.repouso, semGotas: true });
  alto.pose({ T, x: 1570 + (1 - u) * 800, y: CH - 256 * 1.26, s: 1.26, chao: CH, ...hA(T), look: [-0.8, 0.2], mao: GESTO.quadril });
};
